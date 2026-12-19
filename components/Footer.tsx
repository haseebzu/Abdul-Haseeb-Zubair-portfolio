import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Link href="/" className="wordmark footer__wordmark">
            Abdul Haseeb
          </Link>
          <p className="footer__copy">Full-Stack Engineer · SaaS, Business Software & AI</p>
          <p className="footer__standout">
            Build better systems. Make better use of your data.
          </p>
        </div>
        <div className="footer__group">
          <a href="/#work">Work</a>
          <a href="/#about">About</a>
          <a href="/#experience">Experience</a>
          <a href="/#services">Services</a>
          <a href="/#contact">Contact</a>
          <a href="/Abdul-Haseeb-Zubair-CV.pdf" download>
            Download CV
          </a>
        </div>
        <div className="footer__group">
          <a
            href="https://www.linkedin.com/in/abdul-haseeb-zubair-466684243/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="https://github.com/haseebzu" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.upwork.com/freelancers/~0158ccb65a064977ee?mp_source=share"
            target="_blank"
            rel="noreferrer"
          >
            Upwork
          </a>
        </div>
        <div className="footer__group footer__group--right">
          <a href="mailto:abdulhaseebzubair666@gmail.com">
            abdulhaseebzubair666@gmail.com
          </a>
          <p>© 2026 Abdul Haseeb. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
