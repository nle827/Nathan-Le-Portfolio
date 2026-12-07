import Image from "next/image";
import { Bricolage_Grotesque } from "next/font/google";
import { links } from "./data/projects";
import styles from "./home.module.css";

// Accent face for the one-liner, the same one the design portfolio uses for its statements
const accent = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500"], display: "swap" });

// The front door: one portrait split down the middle.
// Left half is the developer portfolio, right half the design portfolio.
// Hovering or focusing a side lights it up and dims the other (see home.module.css).
export default function HomePage() {
  return (
    <main className={styles.stage}>
      <h1 className="sr-only">Nathan Le, developer and designer</h1>

      {/* The two halves of the background and the two tinted copies of the portrait */}
      <div className={`${styles.tint} ${styles.tintDev}`} aria-hidden="true">
        <Image src="/images/home/nathan-dev-bust2.webp" alt="" width={1525} height={1500} priority sizes="(max-width: 700px) 120vw, 60vw" className={styles.portrait} />
      </div>
      <div className={`${styles.tint} ${styles.tintDesign}`} aria-hidden="true">
        <Image src="/images/home/nathan-design-bust2.webp" alt="" width={1525} height={1500} priority sizes="(max-width: 700px) 120vw, 60vw" className={styles.portrait} />
      </div>

      <header className={styles.bar}>
        <span className={`${styles.glass} ${styles.name}`}>Nathan Le</span>
        <p className={`${styles.line} ${accent.className}`}>I build the systems businesses run on and the brands people remember.</p>
        <a href={`mailto:${links.email}`} className={`${styles.glass} ${styles.contact}`}>
          Contact
        </a>
      </header>

      <nav className={styles.doors} aria-label="Portfolios">
        <a href="/dev" className={`${styles.door} ${styles.doorDev}`}>
          <span className={styles.word}>Developer</span>
          <span className={`${styles.glass} ${styles.chip}`}>Business systems and full-stack builds</span>
        </a>
        {/* The design portfolio is static HTML in public/design, so it gets a plain link */}
        <a href="/design" className={`${styles.door} ${styles.doorDesign}`}>
          <span className={styles.word}>Design</span>
          <span className={`${styles.glass} ${styles.chip}`}>Brand, campaigns, web and video</span>
        </a>
      </nav>
    </main>
  );
}
