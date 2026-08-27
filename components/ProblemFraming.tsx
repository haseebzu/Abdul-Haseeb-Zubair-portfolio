"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import styles from "./ProblemFraming.module.css";

const problemCards = [
  {
    number: "01",
    title: "Disconnected Systems",
    body: "Important information exists across multiple tools with no central application.",
    tag: "Systems"
  },
  {
    number: "02",
    title: "Limited Visibility",
    body: "Management has data but lacks the dashboards and systems needed to understand it.",
    tag: "Visibility"
  },
  {
    number: "03",
    title: "Software That Doesn't Fit",
    body: "Off-the-shelf tools don't always match the way a particular business operates.",
    tag: "Operations"
  },
  {
    number: "04",
    title: "Difficult-to-Access Knowledge",
    body: "Important company information exists, but finding the right answer takes too much time.",
    tag: "Knowledge"
  },
  {
    number: "05",
    title: "Ideas Without Implementation",
    body: "The business opportunity exists, but turning it into a reliable software product requires engineering.",
    tag: "Execution"
  }
] as const;

const rotations = [-3, 3, -2.4, 2.8, -2] as const;

const getCardTone = (index: number) =>
  index % 2 === 0 ? styles.problemCardDark : styles.problemCardLight;

export function ProblemFraming() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    const syncViewport = () => setIsMobile(window.innerWidth < 900);
    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isMobile) return;

    const nextIndex = Math.min(
      problemCards.length - 1,
      Math.floor(latest * problemCards.length)
    );

    setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
  });

  const nextIndex = Math.min(activeIndex + 1, problemCards.length - 1);

  return (
    <section
      ref={sectionRef}
      className={`section section--soft ${styles.section}`}
      id="problem"
    >
      <div className={styles.backgroundWord} aria-hidden="true">
        PROBLEM
      </div>

      <div className="container">
        {isMobile ? (
          <div className={styles.mobileLayout}>
            <Reveal>
              <div>
                <SectionHeading
                  label="The Real Problem"
                  title="Businesses Don't Usually Have A Software Problem."
                  accent="They Have A Business Problem That Software Can Solve."
                />
                <div className={styles.copyBlock}>
                  <p className="lead-text">
                    Maybe your customers have no convenient way to interact with your
                    business. Maybe your team is managing important information across
                    spreadsheets, email, and disconnected tools.
                  </p>
                  <p className="body-copy">
                    Maybe your existing application has data but does not give
                    management useful visibility. Or maybe you have an idea for a new
                    digital product and need someone who can turn the requirements
                    into a working application. That is where custom software becomes
                    valuable.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className={styles.mobileCards}>
              {problemCards.map((card, index) => (
                <Reveal key={card.number}>
                  <article
                    className={`${styles.problemCard} ${getCardTone(index)}`}
                  >
                    <div className={styles.cardGlow} aria-hidden="true" />
                    <span className={styles.cardNumber}>{card.number}</span>
                    <h3 className={styles.cardTitle}>{card.title}</h3>
                    <p className={styles.cardBody}>{card.body}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardTag}>{card.tag}</span>
                      <span className={styles.cardGhost}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.scrollStage}>
            <div className={styles.stickyFrame}>
              <div className={styles.layout}>
                <Reveal className={styles.leftColumn}>
                  <div>
                    <SectionHeading
                      label="The Real Problem"
                      title="Businesses Don't Usually Have A Software Problem."
                      accent="They Have A Business Problem That Software Can Solve."
                    />
                    <div className={styles.copyBlock}>
                      <p className="lead-text">
                        Maybe your customers have no convenient way to interact with
                        your business. Maybe your team is managing important
                        information across spreadsheets, email, and disconnected
                        tools.
                      </p>
                      <p className="body-copy">
                        Maybe your existing application has data but does not give
                        management useful visibility. Or maybe you have an idea for a
                        new digital product and need someone who can turn the
                        requirements into a working application. That is where custom
                        software becomes valuable.
                      </p>
                    </div>
                  </div>
                </Reveal>

                <div className={styles.rightColumn}>
                  <div
                    className={`${styles.peekCard} ${getCardTone(nextIndex)}`}
                    aria-hidden="true"
                    style={{
                      transform: `translate(18px, 18px) rotate(${rotations[nextIndex] * 0.65}deg)`
                    }}
                  />

                  <motion.article
                    className={`${styles.problemCard} ${getCardTone(activeIndex)}`}
                    initial={false}
                    animate={{
                      rotate: rotations[activeIndex],
                      y: [20, 0],
                      scale: [0.985, 1]
                    }}
                    transition={{ duration: 0.42, ease: "easeOut" }}
                  >
                    <motion.div
                      key={problemCards[activeIndex].number}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                      className={styles.cardInner}
                    >
                      <div className={styles.cardGlow} aria-hidden="true" />
                      <span className={styles.cardNumber}>
                        {problemCards[activeIndex].number}
                      </span>
                      <h3 className={styles.cardTitle}>
                        {problemCards[activeIndex].title}
                      </h3>
                      <p className={styles.cardBody}>
                        {problemCards[activeIndex].body}
                      </p>
                      <div className={styles.cardFooter}>
                        <span className={styles.cardTag}>
                          {problemCards[activeIndex].tag}
                        </span>
                        <span className={styles.cardGhost}>
                          {problemCards[activeIndex].number}
                        </span>
                      </div>
                    </motion.div>
                  </motion.article>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
