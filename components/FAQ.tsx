"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

const faqs = [
  {
    question: "What kind of role are you looking for?",
    answer:
      "Remote full-stack roles, full-time or contract, on Next.js / React / Node.js / Python products; especially strong where a product needs AI features such as RAG search, document Q&A, and LLM workflows."
  },
  {
    question: "When can you start, and which hours can you work?",
    answer:
      "Available immediately; based in Pakistan (GMT+5); full UK business hours, or US Eastern hours when needed."
  },
  {
    question: "Can you own a feature from design to production?",
    answer:
      "Yes: end-to-end delivery in a product team at Weteck; built OSD Apparels and OUTFITIT alone, from Figma and database design to APIs, admin portals, and deployment."
  },
  {
    question: "Which AI and LLM work have you actually shipped?",
    answer:
      "KnowFlow (RAG with source citations, FastAPI, Qdrant, embeddings); InsightLens (LLM only explains numbers computed by tested code); ProcureSense AI (OpenAI, Google Gemini, and xAI Grok behind one service layer)."
  },
  {
    question: "How do you work in a remote team?",
    answer:
      "Clear written updates, recorded walkthroughs, code reviews, and pull requests on GitHub, with ownership without daily supervision."
  },
  {
    question: "Do you still take freelance projects?",
    answer:
      "Yes, for custom business software, SaaS, and AI apps; book a call or email, and I reply within 24 hours."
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
            title="Quick Answers For Hiring Managers"
            accent="And For Clients Too"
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
