import { motion } from "framer-motion";
import { FiHeart, FiMessageCircle, FiShield, FiTruck, FiZap } from "react-icons/fi";

import { fadeUp, stagger } from "./motion";

export default function Why() {
  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mt-20 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
    >
      <motion.div variants={fadeUp} className="space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--red-600)]">
          Kenapa Wongnyo
        </p>
        <h2 className="font-display text-3xl font-semibold text-[var(--red-900)]">
          Kualitas rumahan, rasa profesional
        </h2>
        <p className="text-[var(--muted)]">
          Kami menjaga tekstur kulit tetap tipis dan renyah, sementara isi dibuat
          lumer dengan bumbu yang seimbang. Dibuat segar setiap hari agar rasa
          selalu maksimal.
        </p>
        <div className="grid gap-4 text-sm">
          <div className="rounded-2xl border border-[var(--red-600-10)] bg-white/70 p-4">
            <p className="inline-flex items-center gap-2 font-semibold text-[var(--red-700)]">
              <FiZap /> Fresh batch harian
            </p>
            <p className="mt-2 text-[var(--muted)]">
              Produksi terbatas untuk menjaga kualitas dan kerenyahan.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--red-600-10)] bg-white/70 p-4">
            <p className="inline-flex items-center gap-2 font-semibold text-[var(--red-700)]">
              <FiHeart /> Isian berlimpah
            </p>
            <p className="mt-2 text-[var(--muted)]">
              Mayo creamy, ragout gurih, dan keju yang lumer.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--red-600-10)] bg-white/70 p-4">
            <p className="inline-flex items-center gap-2 font-semibold text-[var(--red-700)]">
              <FiMessageCircle /> Bisa request level pedas
            </p>
            <p className="mt-2 text-[var(--muted)]">
              Sesuaikan selera, dari mild sampai ekstra pedas.
            </p>
          </div>
        </div>
      </motion.div>
      <motion.div variants={fadeUp} className="grid gap-5">
        <div className="shadow-red-soft rounded-3xl bg-[var(--red-600)] p-6 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-white/70">
            Komitmen
          </p>
          <h3 className="font-display mt-3 text-2xl">
            Rasa yang konsisten, pelayanan cepat
          </h3>
          <p className="mt-3 text-sm text-white/80">
            Pesanan diproses dalam 30 menit setelah konfirmasi.
          </p>
          <div className="mt-6 flex items-center gap-3 text-xs font-semibold text-white/80">
            <FiShield /> Higienis & halal
          </div>
        </div>
        <div className="shadow-red-soft-xs rounded-3xl border border-[var(--red-600-15)] bg-white/80 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--red-600)]">
            Pengiriman
          </p>
          <h3 className="font-display mt-3 text-2xl text-[var(--red-900)]">
            Siap delivery area kota
          </h3>
          <p className="mt-3 text-sm text-[var(--muted)]">
            Aman dibawa, tetap hangat dengan kemasan khusus.
          </p>
          <div className="mt-6 flex items-center gap-3 text-xs font-semibold text-[var(--red-700)]">
            <FiTruck /> Estimasi 30-60 menit
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
