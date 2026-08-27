"use client";

import {
  Database,
  HelpCircle,
  Target,
  TrendingUp,
  Users
} from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import styles from "./ProcessGrid.module.css";

const steps = [
  {
    number: "01",
    title: "What problem are we solving?",
    body: "Before any technology choice, I want clarity on the actual problem so the system is built around the outcome that matters.",
    icon: HelpCircle,
    side: "right",
    highlighted: true
  },
  {
    number: "02",
    title: "Who will use the system?",
    body: "The way a product is designed changes depending on the people using it, their workflow, and the decisions they need to make.",
    icon: Users,
    side: "left",
    highlighted: false
  },
  {
    number: "03",
    title: "What information does it need?",
    body: "Data shape matters. I look at what the application needs to store, surface, connect, and make usable across the business.",
    icon: Database,
    side: "right",
    highlighted: false
  },
  {
    number: "04",
    title: "What does the business need to accomplish?",
    body: "The system has to support a real operational goal, not just exist as software. That keeps scope, priorities, and architecture grounded.",
    icon: Target,
    side: "left",
    highlighted: false
  },
  {
    number: "05",
    title: "What happens when the business grows?",
    body: "I think ahead to scale, complexity, and change so the system can evolve with the business instead of becoming the next bottleneck.",
    icon: TrendingUp,
    side: "right",
    highlighted: false
  }
] as const;

export function ProcessGrid() {
  return (
    <section className="section section--soft" id="process">
      <div className="container">
        <Reveal>
          <SectionHeading
            label="How I Think"
            title="I Don't Start With The Technology."
            accent="I Start With The Problem."
            align="center"
          />
          <p className={styles.intro}>
            Before choosing frameworks, databases or AI models, I want to
            understand:
          </p>
        </Reveal>

        <div className={styles.timeline}>
          <div className={styles.line} aria-hidden="true" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className={`${styles.stepRow} ${
                  step.side === "left" ? styles.stepRowLeft : styles.stepRowRight
                }`}
              >
                <div className={styles.stepColumnLeft}>
                  {step.side === "left" ? (
                    <motion.article
                      className={`${styles.stepCard} ${
                        step.highlighted ? styles.stepCardHighlighted : ""
                      }`}
                      initial={{ opacity: 0, x: -36 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.04 }}
                    >
                      <div className={styles.iconBadge}>
                        <Icon size={20} strokeWidth={2} />
                      </div>
                      <span className={styles.stepNumber}>{step.number}</span>
                      <h3 className={styles.stepTitle}>{step.title}</h3>
                      <p className={styles.stepBody}>{step.body}</p>
                    </motion.article>
                  ) : null}
                </div>

                <div className={styles.centerTrack}>
                  <span
                    className={`${styles.node} ${
                      step.highlighted ? styles.nodeHighlighted : ""
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className={styles.stepColumnRight}>
                  {step.side === "right" ? (
                    <motion.article
                      className={`${styles.stepCard} ${
                        step.highlighted ? styles.stepCardHighlighted : ""
                      }`}
                      initial={{ opacity: 0, x: 36 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.04 }}
                    >
                      <div className={styles.iconBadge}>
                        <Icon size={20} strokeWidth={2} />
                      </div>
                      <span className={styles.stepNumber}>{step.number}</span>
                      <h3 className={styles.stepTitle}>{step.title}</h3>
                      <p className={styles.stepBody}>{step.body}</p>
                    </motion.article>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        <Reveal>
          <div className={styles.outro}>
            <p>
              Only then should the technical decisions begin. This keeps the
              technology focused on the outcome instead of letting the
              technology dictate the product.
            </p>
            <p className={styles.flow}>
              Business Problem → Requirements → System Design → Engineering →
              Product
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
