"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "3+", label: "Years Building Products", cardClass: "trust-bar__item--tall" },
  { value: "7+", label: "Products Shipped", cardClass: "trust-bar__item--featured" },
  { value: "10", label: "Week Full Builds", cardClass: "trust-bar__item--top" },
  { value: "2", label: "Day Proposal Turnaround", cardClass: "trust-bar__item--bottom" }
] as const;

const headingVariants = {
  hidden: { opacity: 0, y: 28, clipPath: "inset(0 0 100% 0)" },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 56, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const contentVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.12 }
  }
};

export function StatsBar() {
  return (
    <section className="section section--soft section--tight">
      <div className="container">
        <motion.h2
          className="stats-bar__title"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={headingVariants}
        >
          What You&apos;re Hiring For
        </motion.h2>

        <motion.div
          className="trust-bar trust-bar--stats"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          variants={gridVariants}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              className={`trust-bar__item ${stat.cardClass}`}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.24, ease: "easeOut" } }}
            >
              <motion.span
                className="trust-bar__mark"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.7, rotate: -18 }}
                whileInView={{ opacity: 0.9, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              />

              <motion.div variants={contentVariants} className="trust-bar__content">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
