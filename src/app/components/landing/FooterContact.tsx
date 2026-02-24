import { motion } from "framer-motion";
import { FiHome, FiMessageCircle } from "react-icons/fi";

import { fadeUp } from "./motion";

export default function FooterContact() {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="mt-16 text-center"
    >
      <div className="inline-flex flex-wrap items-center justify-center gap-4 rounded-full border border-[var(--red-600-20)] bg-white/80 px-6 py-3 text-sm font-semibold text-[var(--red-700)]">
        <span className="inline-flex items-center gap-2">
          <FiMessageCircle /> WhatsApp: 08xx-xxxx-xxxx
        </span>
        <span className="h-2 w-2 rounded-full bg-[var(--red-500)]" />
        <span className="inline-flex items-center gap-2">
          <FiHome /> Instagram: @risolwongnyo
        </span>
      </div>
      <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
        Siap kirim setiap hari, jam 10.00 - 20.00
      </p>
    </motion.section>
  );
}
