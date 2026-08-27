"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

const faqs = [
  {
    question: "What types of projects do you take on?",
    answer:
      "I focus on custom business software, SaaS platforms, and AI-powered applications. That includes customer and admin portals, dashboards, management systems, B2B products, knowledge systems, and AI analytics tools."
  },
  {
    question: "Can you build an entire application?",
    answer:
      "Yes. I work across frontend development, backend APIs, databases, application architecture, and AI integration, so I can build complete web applications rather than only isolated features."
  },
  {
    question: "Can you add AI to an existing application?",
    answer:
      "Yes, where AI provides a meaningful benefit. That can include document-based assistants, semantic search, natural-language interfaces, analytics copilots, and other LLM-powered workflows."
  },
  {
    question: "Do you only work on AI projects?",
    answer:
      "No. AI is one capability I can bring to a project. Many business problems are better solved with well-designed conventional software, and AI should only be introduced where it creates real value."
  },
  {
    question: "How much does a project cost?",
    answer:
      "Cost depends on scope, complexity, and requirements. After understanding the project properly, I can define the scope and provide an estimate that fits the actual work."
  },
  {
    question: "How long does development take?",
    answer:
      "That depends on the size of the system. Smaller, clearly defined applications can take several weeks, while larger business systems and SaaS products require longer development cycles."
  },
  {
    question: "Can we start with a smaller version first?",
    answer:
      "Yes. For larger ideas, defining a focused first version is often the best way to validate the core product before investing in additional functionality."
  },
  {
    question: "Do you work internationally?",
    answer:
      "Yes. I'm based in Pakistan and available for remote projects with businesses and founders internationally."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section section--soft">
      <div className="container narrow">
        <Reveal>
          <SectionHeading
            label="FAQ"
            title="Questions Clients Usually Ask"
            accent="Before We Start"
            align="center"
          />
        </Reveal>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <Reveal key={faq.question} className="faq-item">
                <button
                  className="faq-trigger"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  type="button"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={
                      isOpen
                        ? "faq-trigger__icon faq-trigger__icon--open"
                        : "faq-trigger__icon"
                    }
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      className="faq-answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
