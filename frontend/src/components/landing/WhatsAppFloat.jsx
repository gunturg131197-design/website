import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WA_LINK } from "@/constants/site";

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.6, type: "spring", stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] text-black flex items-center justify-center shadow-[0_8px_30px_rgba(37,211,102,0.35)]"
      aria-label="Hubungi via WhatsApp"
      data-testid="whatsapp-float-button"
    >
      <MessageCircle size={26} strokeWidth={2.2} />
    </motion.a>
  );
}
