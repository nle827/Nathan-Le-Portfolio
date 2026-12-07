import Image from "next/image";
import Link from "next/link";
import { links } from "./data/projects";
import styles from "./home.module.css";

// The front door: name, one line, contact, and the two portfolios.
export default function HomePage() {
  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <div>
          <h1 className={`display ${styles.name}`}>Nathan Le</h1>
          <p className={styles.line}>
            Software developer in Los Angeles. I build and design the systems that businesses run on.
          </p>
        </div>
        <a href={`mailto:${links.email}`} className="btn btn-olive">
          Get in touch
        </a>
      </header>

      <nav className={styles.doors} aria-label="Portfolios">
        <Link href="/dev" className={`${styles.door} ${styles.dev}`}>
          <div className={styles.shot}>
            <Image
              src="/images/trueline/board.webp"
              alt=""
              width={1410}
              height={600}
              priority
              sizes="(max-width: 700px) 100vw, 60vw"
            />
          </div>
          <div className={styles.label}>
            <h2 className={`display ${styles.title}`}>Developer</h2>
            <p className={styles.sub}>Business systems and full-stack builds.</p>
            <span className={styles.pill}>View work</span>
          </div>
        </Link>

        {/* The design portfolio is static HTML in public/design, so it gets a plain link */}
        <a href="/design" className={`${styles.door} ${styles.design}`}>
          <Image
            src="/images/shinsei_static_portrait.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 700px) 100vw, 50vw"
            className={styles.photo}
          />
          <div className={styles.label}>
            <h2 className={`display ${styles.title}`}>Design</h2>
            <p className={styles.sub}>Brand, campaign and web design.</p>
            <span className={styles.pill}>View work</span>
          </div>
        </a>
      </nav>
    </main>
  );
}
