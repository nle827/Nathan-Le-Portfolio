import Image from "next/image";
import WorkList from "./components/WorkList";
import { works, links } from "./data/projects";
import { skills } from "./data/about";

export default function HomePage() {
  return (
    <main>
      {/* Intro */}
      <section className="bg-white">
        <div className="max-w-[1080px] mx-auto px-5 pt-28 sm:pt-36 pb-14 sm:pb-20">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-full overflow-hidden bg-[var(--surface)]">
              <Image
                src="/images/headshot.webp"
                alt="Nathan Le"
                fill
                priority
                sizes="112px"
                className="object-cover object-[50%_30%] focus-in"
              />
            </div>
            <div>
              <h1 className="display text-[40px] sm:text-[56px]">Nathan Le</h1>
              <p className="mt-2 text-[20px] sm:text-[22px] leading-snug text-[var(--ink-2)] max-w-[620px]">
                I build business systems and the screens people use them through. Software developer in Los Angeles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="bg-white scroll-mt-20">
        <div className="max-w-[1080px] mx-auto px-5 pb-20 sm:pb-28">
          <h2 className="text-[15px] text-[var(--ink-2)] mb-3">Selected work</h2>
          <WorkList works={works} />
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-[var(--surface)] scroll-mt-16">
        <div className="max-w-[1080px] mx-auto px-5 py-20 sm:py-28">
          <h2 className="display text-[36px] sm:text-[48px]">Skills and technologies.</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="text-[15px] text-[var(--ink-2)]">{s.group}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span key={item} className="rounded-full bg-white px-3.5 py-1.5 text-[15px] text-[var(--ink)] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white scroll-mt-16">
        <div className="max-w-[1080px] mx-auto px-5 py-20 sm:py-28 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <h2 className="display text-[36px] sm:text-[48px]">Let&apos;s talk.</h2>
            <p className="mt-3 text-[20px] text-[var(--ink-2)]">Hiring, or have something you want built? Send me a note.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${links.email}`} className="btn btn-olive">Email me</a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">LinkedIn</a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub</a>
          </div>
        </div>
      </section>
    </main>
  );
}
