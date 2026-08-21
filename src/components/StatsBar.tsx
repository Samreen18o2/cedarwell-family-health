"use client";

import { motion, useReducedMotion } from "framer-motion";
import { copy } from "@/content/copy";

const ease = [0.22, 1, 0.36, 1] as const;

export function StatsBar() {
  const reduce = useReducedMotion();

  return (
    <section className="cw-stats" aria-label="Clinic highlights">
      <div className="cw-stats-inner">
        <ul className="cw-stats-list">
          {copy.stats.items.map((item, i) => (
            <motion.li
              key={item.label}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07, ease }}
              className="cw-stats-item"
            >
              <span className="cw-stats-value">{item.value}</span>
              <span className="cw-stats-label">{item.label}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
