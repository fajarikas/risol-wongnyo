import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";

import { fadeUp, stagger } from "./motion";

const items = [
  {
    name: "Risol Smoke Beef",
    note: "Saus creamy, keju melt",
    price: "Rp7.500",
  },
  {
    name: "Risol Mayo Pedas",
    note: "Pedasnya nendang",
    price: "Rp7.000",
  },
  {
    name: "Risol Ragout Ayam",
    note: "Klasik favorit keluarga",
    price: "Rp6.500",
  },
];

export default function Variants() {
  return (
    <motion.section
      id="varian"
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mt-20 scroll-mt-28"
    >
      <motion.div variants={fadeUp} className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--red-600)]">
            Varian Favorit
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[var(--red-900)]">
            Isi melimpah, rasa berani
          </h2>
        </div>
        <span className="hidden text-sm font-semibold text-[var(--muted)] sm:inline">
          Bisa mix varian
        </span>
      </motion.div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <motion.div
            key={item.name}
            variants={fadeUp}
            className="shadow-red-soft-xs rounded-3xl border border-[var(--red-600-10)] bg-white/80 p-6"
          >
            <div className="flex items-center justify-between text-sm text-[var(--muted)]">
              <span className="inline-flex items-center gap-2">
                <FiHeart /> Isi melimpah
              </span>
              <span className="rounded-full bg-[var(--red-600-10)] px-3 py-1 text-xs font-semibold text-[var(--red-700)]">
                Top 3
              </span>
            </div>
            <h3 className="font-display mt-4 text-2xl font-semibold text-[var(--red-900)]">
              {item.name}
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{item.note}</p>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-lg font-semibold text-[var(--red-700)]">
                {item.price}
              </span>
              <button className="rounded-full border border-[var(--red-600-20)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--red-700)] transition hover:border-[var(--red-600)] hover:text-[var(--red-600)]">
                Add
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
