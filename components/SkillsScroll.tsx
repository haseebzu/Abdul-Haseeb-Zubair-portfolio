"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./SkillsScroll.module.css";

type Keyword = {
  label: string;
  offset: number;
};

type ServiceBlockData = {
  label: string;
  heading: string;
  description: string;
  keywords: readonly Keyword[];
};

const serviceBlocks: readonly ServiceBlockData[] = [
  {
    label: "01 — SaaS Platforms",
    heading: "End-To-End Web Applications",
    description:
      "End-to-end web applications for businesses and product ideas. From authentication and user management to dashboards, databases, APIs and role-based access — built as complete software products rather than disconnected features.",
    keywords: [
      { label: "B2B SaaS", offset: 0 },
      { label: "Customer Portals", offset: 38 },
      { label: "Vendor Portals", offset: 14 },
      { label: "Subscription Applications", offset: 54 },
      { label: "Multi-User Platforms", offset: 22 }
    ]
  },
  {
    label: "02 — Business Applications",
    heading: "Software Built Around Real Operations",
    description:
      "Custom applications designed around the way your business actually operates. Whether it's an internal management system, customer platform, admin portal or data-driven dashboard, the goal is to turn business requirements into practical software.",
    keywords: [
      { label: "Management Systems", offset: 48 },
      { label: "Admin Portals", offset: 12 },
      { label: "Internal Applications", offset: 42 },
      { label: "Business Dashboards", offset: 26 },
      { label: "Customer Platforms", offset: 58 }
    ]
  },
  {
    label: "03 — AI Applications",
    heading: "AI Interfaces With Practical Value",
    description:
      "AI capabilities integrated into real business applications — not AI added simply for the sake of using AI. I build systems that help businesses work with their documents, knowledge and data through modern AI interfaces.",
    keywords: [
      { label: "RAG Applications", offset: 18 },
      { label: "Document Intelligence", offset: 46 },
      { label: "AI Analytics", offset: 10 },
      { label: "Natural-Language Interfaces", offset: 34 }
    ]
  }
] as const;

type ServiceBlockProps = ServiceBlockData;

type KeywordListProps = {
  keywords: readonly {
    label: string;
    offset: number;
  }[];
};

function KeywordList({ keywords }: KeywordListProps) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(listRef, { once: true, amount: 0.2 });

  return (
    <div ref={listRef} className={styles.keywordsList}>
      {keywords.map((keyword, index) => (
        <motion.div
          key={keyword.label}
          className={styles.keywordItem}
          initial={{ x: 100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
          transition={{
            duration: 0.6,
            delay: index * 0.07,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          {keyword.label}
        </motion.div>
      ))}
    </div>
  );
}

function ServiceBlock({ label, heading, description, keywords }: ServiceBlockProps) {
  return (
    <article className={styles.block}>
      <div className={styles.stickyColumn}>
        <div className={styles.stickyInner}>
          <p className={styles.kicker}>{label}</p>
          <h3 className={styles.title}>{heading}</h3>
          <p className={styles.copy}>{description}</p>
        </div>
      </div>

      <div className={styles.keywordsColumn}>
        <div className={styles.divider} aria-hidden="true" />
        <KeywordList keywords={keywords} />
      </div>
    </article>
  );
}

export function SkillsScroll() {
  return (
    <div className={styles.sectionBody}>
      {serviceBlocks.map((block) => (
        <ServiceBlock
          key={block.label}
          label={block.label}
          heading={block.heading}
          description={block.description}
          keywords={block.keywords}
        />
      ))}
    </div>
  );
}
