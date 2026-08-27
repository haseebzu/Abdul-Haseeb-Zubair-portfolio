import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import styles from "./ThinkingProcess.module.css";

const questionCards = [
  {
    number: "01",
    title: "What problem are we solving?",
    image: "/images/what we solving.png",
    className: styles.cardTall
  },
  {
    number: "02",
    title: "Who will use the system?",
    image: "/images/who will use this.png",
    className: styles.cardTop
  },
  {
    number: "03",
    title: "What information does it need?",
    image: "/images/What information does it need.png",
    className: styles.cardWide
  },
  {
    number: "04",
    title: "What does the business need to accomplish?",
    image: "/images/What does the business need to accomplish.png",
    className: styles.cardBottomWide
  },
  {
    number: "05",
    title: "What happens when the business grows?",
    image: "/images/What happens when the business grows.png",
    className: styles.cardSmall
  }
] as const;

const processCards = [
  "Business Problem",
  "Requirements",
  "System Design",
  "Engineering",
  "Product"
] as const;

export function ThinkingProcess() {
  return (
    <section className={`section section--soft ${styles.section}`} id="process">
      <div className="container">
        <Reveal>
          <SectionHeading
            label="How I Think"
            title="I Don't Start With The Technology."
            accent="I Start With The Problem."
            align="center"
          />
          <p className={styles.intro}>
            Before choosing frameworks, databases, or AI models, I want to
            understand:
          </p>
        </Reveal>

        <Reveal>
          <div className={styles.grid}>
            {questionCards.map((card) => (
              <article
                key={card.number}
                className={`${styles.questionCard} ${card.className}`}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className={styles.questionImage}
                />
                <div className={styles.imageOverlay} />
                <span className={styles.cardNumber}>{card.number}</span>
                <div className={styles.cardContent}>
                  <h3>{card.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className={styles.outro}>
            <p>
              Only then should the technical decisions begin. This keeps the
              technology focused on the outcome instead of letting the
              technology dictate the product.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className={styles.processRow}>
            {processCards.map((item, index) => (
              <article key={item} className={styles.processCard}>
                <span className={styles.processNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4>{item}</h4>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
