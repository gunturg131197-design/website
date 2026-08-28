from fastapi import FastAPI, APIRouter
import re
import ipaddress
import httpx
from html import escape
from html.parser import HTMLParser
from urllib.parse import urlparse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]
EMAIL_REPLY_TO = os.environ.get("EMAIL_REPLY_TO")
OWNER_EMAIL = os.environ.get("OWNER_EMAIL")

_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan(); scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} != real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str) -> str | None:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if EMAIL_REPLY_TO:
        payload["contact_email"] = EMAIL_REPLY_TO
    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(
            f"{EMAIL_BASE_URL}/api/v1/email/send",
            headers={"X-Email-Key": EMAIL_KEY},
            json=payload,
        )
    resp.raise_for_status()
    return resp.json().get("id")


def _contact_email_html(c) -> str:
    def row(label, value):
        return (f'<tr><td style="padding:10px 16px;border:1px solid #27272a;color:#a1a1aa;'
                f'font-size:12px;text-transform:uppercase;letter-spacing:1px;width:140px">{label}</td>'
                f'<td style="padding:10px 16px;border:1px solid #27272a;color:#ffffff;font-size:14px">{value}</td></tr>')

    return (
        '<table role="presentation" width="100%" style="background:#050505;padding:32px 16px">'
        '<tr><td align="center"><table role="presentation" width="600" style="max-width:600px">'
        '<tr><td style="padding:0 0 20px 0;font-family:Arial,sans-serif">'
        '<span style="color:#ff5a00;font-size:12px;letter-spacing:3px;text-transform:uppercase">Permintaan Penawaran Baru</span>'
        f'<h1 style="color:#ffffff;font-size:26px;margin:8px 0 0 0">{escape(c.layanan)}</h1>'
        '</td></tr>'
        '<tr><td><table role="presentation" width="100%" style="border-collapse:collapse;font-family:Arial,sans-serif">'
        + row("Nama", escape(c.nama))
        + row("Perusahaan", escape(c.perusahaan or "-"))
        + row("Telepon", escape(c.telepon))
        + row("Email", escape(c.email or "-"))
        + row("Layanan", escape(c.layanan))
        + row("Pesan", escape(c.pesan).replace("\n", "<br>"))
        + row("Waktu", escape(c.timestamp.strftime("%d %b %Y %H:%M UTC")))
        + '</table></td></tr>'
        '<tr><td style="padding:20px 0 0 0;font-family:Arial,sans-serif;font-size:12px;color:#71717a">'
        f'Dikirim otomatis dari formulir website {escape(EMAIL_FROM_NAME)}. Segera hubungi calon klien di atas.'
        '</td></tr></table></td></tr></table>'
    )


class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nama: str
    perusahaan: Optional[str] = ""
    telepon: str
    email: Optional[str] = ""
    layanan: str
    pesan: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactMessageCreate(BaseModel):
    nama: str
    perusahaan: Optional[str] = ""
    telepon: str
    email: Optional[str] = ""
    layanan: str
    pesan: str


@api_router.get("/")
async def root():
    return {"message": "Trirara Tunggal Putra API"}


@api_router.post("/contacts", response_model=ContactMessage)
async def create_contact(input: ContactMessageCreate):
    obj = ContactMessage(**input.model_dump())
    doc = obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.contacts.insert_one(doc)
    if OWNER_EMAIL:
        try:
            email_id = await send_email(
                to=OWNER_EMAIL,
                subject=f"Penawaran Baru: {obj.layanan} — {obj.nama}",
                html=_contact_email_html(obj),
            )
            logger.info(f"Notifikasi email terkirim: {email_id}")
        except Exception as e:
            logger.error(f"Notifikasi email gagal: {e}")
    return obj


@api_router.get("/contacts", response_model=List[ContactMessage])
async def list_contacts():
    items = await db.contacts.find({}, {"_id": 0}).sort("timestamp", -1).to_list(500)
    for item in items:
        if isinstance(item.get('timestamp'), str):
            item['timestamp'] = datetime.fromisoformat(item['timestamp'])
    return items


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
