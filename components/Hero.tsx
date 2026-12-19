"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { BookCallButton } from "@/components/BookCallButton";

const navItems = [
  { href: "#work", label: "Work", id: "work" },
  { href: "#about", label: "About", id: "about" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#services", label: "Services", id: "services" },
  { href: "#contact", label: "Contact", id: "contact" }
] as const;

export function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("top");
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  useEffect(() => {
    const syncViewport = () => setIsMobile(window.innerWidth < 820);
    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  useEffect(() => {
    const sectionIds = ["top", ...navItems.map((item) => item.id)];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const updateActiveSection = () => {
      const navOffset = 140;
      const scrollPosition = window.scrollY + navOffset;
      let current = "top";

      for (const section of sections) {
        const sectionTop = section.offsetTop;
        if (scrollPosition >= sectionTop) {
          current = section.id;
        } else {
          break;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const leftX = useTransform(scrollYProgress, [0, 1], ["0%", isMobile ? "0%" : "-110%"]);
  const rightX = useTransform(scrollYProgress, [0, 1], ["0%", isMobile ? "0%" : "110%"]);
  const leftY = useTransform(scrollYProgress, [0, 1], ["0%", isMobile ? "-105%" : "0%"]);
  const rightY = useTransform(scrollYProgress, [0, 1], ["0%", isMobile ? "105%" : "0%"]);

  return (
    <section ref={containerRef} className="hero-wrap" id="top">
      <div className="hero-sticky">
        <nav className="hero-nav hero-nav--floating container">
          <Link
            href="#top"
            className={`wordmark ${activeSection === "top" ? "is-active" : ""}`}
          >
            <span className="wordmark__badge">AH</span>
            <span className="wordmark__label">Abdul Haseeb</span>
          </Link>
          <div className="hero-nav__links">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={activeSection === item.id ? "is-active" : ""}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <BookCallButton className="button button--primary button--small">
            Book a Call
          </BookCallButton>
        </nav>

        <div className="hero-panels">
          <motion.div
            className="hero-panel hero-panel--left"
            style={{ x: leftX, y: leftY }}
          >
            <div className="hero-panel__image-wrap hero-panel__image-wrap--left">
              <Image
                src="/images/hero secction.svg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="hero-panel__image"
              />
            </div>
            <div className="hero-panel__shade" />
          </motion.div>
          <motion.div
            className="hero-panel hero-panel--right"
            style={{ x: rightX, y: rightY }}
          >
            <div className="hero-panel__image-wrap hero-panel__image-wrap--right">
              <Image
                src="/images/hero secction.svg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="hero-panel__image"
              />
            </div>
            <div className="hero-panel__shade" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
