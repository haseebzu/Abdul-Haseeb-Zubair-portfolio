import Image from "next/image";
import styles from "./ProblemGrid.module.css";

const problemRows = [
  {
    textSide: "right",
    problem: {
      number: "01",
      title: "Disconnected Systems",
      body: "Important information exists across multiple tools with no central application."
    },
    photos: [
      {
        src: "/images/hero secction.svg",
        alt: "Monochrome business workspace with people moving through a modern environment",
        position: "14% center"
      },
      {
        src: "/images/hero secction.svg",
        alt: "Monochrome architectural workspace crop with depth and motion",
        position: "38% center"
      }
    ]
  },
  {
    textSide: "left",
    problem: {
      number: "02",
      title: "Limited Visibility",
      body: "Management has data but lacks the dashboards and systems needed to understand it."
    },
    photos: [
      {
        src: "/images/hero secction.svg",
        alt: "Monochrome crop of people walking through a business setting",
        position: "57% center"
      },
      {
        src: "/images/hero secction.svg",
        alt: "Monochrome business environment with darker architectural framing",
        position: "79% center"
      }
    ]
  },
  {
    textSide: "right",
    problem: {
      number: "03",
      title: "Software That Doesn't Fit",
      body: "Off-the-shelf tools do not always match the way a particular business actually operates."
    },
    photos: [
      {
        src: "/images/hero secction.svg",
        alt: "Monochrome interior workspace crop showing motion blur and structure",
        position: "25% center"
      },
      {
        src: "/images/hero secction.svg",
        alt: "Monochrome office photo crop emphasizing distance and movement",
        position: "66% center"
      }
    ]
  },
  {
    textSide: "left",
    problem: {
      number: "04",
      title: "Difficult-to-Access Knowledge",
      body: "Important company information exists, but finding the right answer takes too much time."
    },
    photos: [
      {
        src: "/images/hero secction.svg",
        alt: "Monochrome photo of business activity in a dark modern space",
        position: "46% center"
      },
      {
        src: "/images/hero secction.svg",
        alt: "Monochrome workspace crop focused on people in motion",
        position: "88% center"
      }
    ]
  },
  {
    textSide: "right",
    problem: {
      number: "05",
      title: "Ideas Without Implementation",
      body: "The opportunity exists, but turning it into a reliable software product still requires engineering."
    },
    photos: [
      {
        src: "/images/hero secction.svg",
        alt: "Monochrome environment crop with architectural lines and business movement",
        position: "18% center"
      },
      {
        src: "/images/hero secction.svg",
        alt: "Monochrome photo crop emphasizing contrast and workplace depth",
        position: "72% center"
      }
    ]
  }
] as const;

function PhotoTile({
  src,
  alt,
  position
}: {
  src: string;
  alt: string;
  position: string;
}) {
  return (
    <article className={`${styles.tile} ${styles.photoTile}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw"
        className={styles.photo}
        style={{ objectPosition: position }}
      />
    </article>
  );
}

function TextTile({
  number,
  title,
  body
}: {
  number: string;
  title: string;
  body: string;
}) {
  return (
    <article className={`${styles.tile} ${styles.textTile}`}>
      <span className={styles.index}>{number}</span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{body}</p>
    </article>
  );
}

export function ProblemGrid() {
  return (
    <div className={styles.shell}>
      {problemRows.map((row) => (
        <div key={row.problem.number} className={styles.row}>
          {row.textSide === "left" ? (
            <>
              <TextTile {...row.problem} />
              <PhotoTile {...row.photos[0]} />
              <PhotoTile {...row.photos[1]} />
            </>
          ) : (
            <>
              <PhotoTile {...row.photos[0]} />
              <PhotoTile {...row.photos[1]} />
              <TextTile {...row.problem} />
            </>
          )}
        </div>
      ))}
    </div>
  );
}
