import { motion } from "framer-motion";
import {
  FiGrid,
  FiHeart,
  FiShield,
  FiShoppingBag,
  FiStar,
  FiZap,
} from "react-icons/fi";

import { fadeUp, stagger } from "./motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="lg:mt-16 mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center scroll-mt-32"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="space-y-6"
      >
        <motion.div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--red-600-10)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--red-700)]">
            Fresh batch hari ini
            <span className="h-2 w-2 rounded-full bg-[var(--red-500)]" />
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--red-600-20)] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--red-700)]">
            <FiZap />
            Lumer & renyah
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--red-600-20)] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--red-700)]">
            <FiShield />
            Bahan premium
          </span>
        </motion.div>
        <motion.h1
          variants={fadeUp}
          className="font-display text-4xl font-semibold leading-tight text-[var(--red-900)] sm:text-5xl lg:text-6xl"
        >
          Risol renyah berlapis kulit tipis, isian lumer yang bikin nagih.
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="max-w-xl text-lg text-[var(--muted)]"
        >
          Dibuat homemade dengan bahan pilihan. Setiap gigitan terasa gurih,
          legit, dan hangat. Cocok untuk snack keluarga, arisan, hingga catering
          kantor.
        </motion.p>
        <motion.div
          variants={fadeUp}
          className="flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <button className="shadow-red-soft-sm inline-flex items-center justify-center gap-2 rounded-full bg-[var(--red-600)] px-8 py-4 text-base font-semibold text-white transition hover:bg-[var(--red-500)]">
            <FiShoppingBag />
            Pesan Sekarang
          </button>
          <button className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--red-600-30)] bg-white/70 px-8 py-4 text-base font-semibold text-[var(--red-700)] transition hover:border-[var(--red-600)] hover:text-[var(--red-600)]">
            <FiGrid />
            Lihat Menu
          </button>
        </motion.div>
        <motion.div
          variants={fadeUp}
          className="grid max-w-xl grid-cols-3 gap-4 text-center text-sm font-semibold text-[var(--red-700)]"
        >
          <div className="rounded-2xl border border-[var(--red-600-10)] bg-white/70 px-3 py-4">
            <span className="inline-flex items-center justify-center gap-2">
              <FiHeart /> 2000+
            </span>
            <span className="block text-xs text-[var(--muted)]">
              Risol terjual
            </span>
          </div>
          <div className="rounded-2xl border border-[var(--red-600-10)] bg-white/70 px-3 py-4">
            <span className="inline-flex items-center justify-center gap-2">
              <FiStar /> 4.9/5
            </span>
            <span className="block text-xs text-[var(--muted)]">
              Rating pelanggan
            </span>
          </div>
          <div className="rounded-2xl border border-[var(--red-600-10)] bg-white/70 px-3 py-4">
            <span className="inline-flex items-center justify-center gap-2">
              <FiGrid /> 5 varian
            </span>
            <span className="block text-xs text-[var(--muted)]">
              Favorit selalu
            </span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative"
      >
        <div className="absolute -right-6 top-10 h-24 w-24 rounded-3xl bg-[var(--red-600-20)] blur-2xl" />
        <div className="absolute -left-8 bottom-8 h-28 w-28 rounded-full bg-[var(--orange-400)] opacity-30 blur-2xl" />
        <div className="shadow-red-soft relative rounded-[32px] border border-[var(--red-600-20)] bg-[var(--paper)] p-8">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--red-600)]">
                Signature Box
              </p>
              <h3 className="font-display mt-3 text-2xl font-semibold text-[var(--red-900)]">
                Paket Risol Lumer
              </h3>
            </div>
            <span className="rounded-full bg-[var(--red-600)] px-3 py-1 text-xs font-semibold text-white">
              Best Seller
            </span>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="relative h-24 overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--cream)] via-white to-[var(--cream-2)] shadow-inner">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(214,31,31,0.15),transparent_60%)]" />
            </div>
            <div className="relative h-24 overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--cream-2)] via-white to-[var(--cream)] shadow-inner">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(214,31,31,0.12),transparent_60%)]" />
            </div>
            <div className="relative h-24 overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--cream)] via-white to-[var(--cream-2)] shadow-inner">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_60%,rgba(214,31,31,0.12),transparent_60%)]" />
            </div>
          </div>
          <div className="mt-6 space-y-3 text-sm text-[var(--muted)]">
            <p>12 pcs risol pilihan + saus cocol spesial.</p>
            <div className="flex items-center justify-between text-lg font-semibold text-[var(--red-700)]">
              <span>Mulai Rp48.000</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--red-600)]">
                Ready
              </span>
            </div>
          </div>
          <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--red-600)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--red-500)]">
            <FiShoppingBag />
            Order Box Ini
          </button>
        </div>
      </motion.div>
    </section>
  );
}
