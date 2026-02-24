import { motion } from "framer-motion";
import { FiShoppingBag } from "react-icons/fi";

import { fadeUp, stagger } from "./motion";

const items = [
  {
    name: "Paket Duo",
    desc: "6 pcs mix varian + saus",
    price: "Rp28.000",
  },
  {
    name: "Paket Family",
    desc: "12 pcs mix varian + saus",
    price: "Rp48.000",
  },
  {
    name: "Paket Party",
    desc: "24 pcs mix varian + saus",
    price: "Rp88.000",
  },
];

export default function Packages() {
  return (
    <motion.section
      id="paket"
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mt-20 scroll-mt-28"
    >
      <motion.div variants={fadeUp} className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--red-600)]">
          Paket Hemat
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold text-[var(--red-900)]">
          Lebih hemat untuk rame-rame
        </h2>
      </motion.div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <motion.div
            key={item.name}
            variants={fadeUp}
            className="shadow-red-soft-xs rounded-3xl border border-[var(--red-600-10)] bg-white/80 p-6 text-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--red-600)]">
              {item.name}
            </p>
            <p className="mt-3 text-sm text-[var(--muted)]">{item.desc}</p>
            <p className="font-display mt-6 text-3xl font-semibold text-[var(--red-700)]">
              {item.price}
            </p>
            <button className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--red-600)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--red-500)]">
              <FiShoppingBag />
              Pilih Paket
            </button>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
