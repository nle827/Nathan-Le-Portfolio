import Link from "next/link";
import { links } from "../data/projects";

export default function ContactCTA() {
  return (
    <section className="bg-[var(--surface)]">
      <div className="max-w-[980px] mx-auto px-5 py-20 sm:py-24 text-center">
        <h2 className="display text-[36px] sm:text-[48px]">Let&apos;s talk.</h2>
        <p className="mt-4 text-[19px] text-[var(--ink-2)]">Hiring, or have something you want built? Send me a note.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href={`mailto:${links.email}`} className="btn btn-olive">Email me</a>
          <Link href="/dev#work" className="btn btn-ghost">See all work</Link>
        </div>
      </div>
    </section>
  );
}
