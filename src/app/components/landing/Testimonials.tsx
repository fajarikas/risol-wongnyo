import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

import { fadeUp, stagger } from "./motion";

const items = [
  {
    name: "Dina, BSD",
    quote: "Kulit risolnya tipis banget, crunchy, isinya creamy parah.",
  },
  {
    name: "Rafi, Gading Serpong",
    quote: "Paket family habis dalam 10 menit. Repeat order!",
  },
  {
    name: "Lia, Alam Sutera",
    quote: "Bisa request pedas, sausnya enak banget.",
  },
];

export default function Testimonials() {
  return (
    <motion.section
      id="testimoni"
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mt-20 grid gap-6 lg:grid-cols-3 scroll-mt-28"
    >
      {items.map((item) => (
        <motion.div
          key={item.name}
          variants={fadeUp}
          className="shadow-red-soft-xs rounded-3xl border border-[var(--red-600-10)] bg-[var(--paper)] p-6"
        >
          <p className="text-sm text-[var(--muted)]">"{item.quote}"</p>
          <p className="mt-4 text-sm font-semibold text-[var(--red-700)]">
            <span className="inline-flex items-center gap-2">
              <FiStar /> {item.name}
            </span>
          </p>
        </motion.div>
      ))}
    </motion.section>
  );
}
