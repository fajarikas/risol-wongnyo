import { motion } from "framer-motion";
import { FiMessageCircle, FiShield, FiTruck } from "react-icons/fi";

import { fadeUp } from "./motion";

export default function OrderSteps() {
  return (
    <motion.section
      id="cara"
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="shadow-red-soft mt-20 rounded-[36px] border border-[var(--red-600-10)] bg-[var(--red-600)] p-10 text-white"
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/70">
            Cara Pesan
          </p>
          <h2 className="font-display text-3xl font-semibold">
            Tinggal chat, risol langsung meluncur
          </h2>
          <p className="text-sm text-white/80">
            Tulis varian, jumlah, dan alamat. Kami siapkan, kemas, dan kirim
            secepatnya.
          </p>
        </div>
        <div className="grid gap-4 text-sm">
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="inline-flex items-center gap-2 font-semibold">
              <FiMessageCircle /> 1. Kirim order via WhatsApp
            </p>
            <p className="mt-2 text-white/80">
              Format mudah, tinggal sebut varian dan jumlah.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="inline-flex items-center gap-2 font-semibold">
              <FiShield /> 2. Konfirmasi & pembayaran
            </p>
            <p className="mt-2 text-white/80">
              Kami kabari stok dan total biaya.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="inline-flex items-center gap-2 font-semibold">
              <FiTruck /> 3. Siap dikirim hangat
            </p>
            <p className="mt-2 text-white/80">
              Estimasi pengiriman 30-60 menit.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
