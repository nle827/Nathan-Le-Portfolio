import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactCTA from "../../../components/ContactCTA";
import { links } from "../../../data/projects";

export const metadata: Metadata = {
  title: "Trueline and Homze case study",
  description:
    "How Nathan Le helped fold four apps into one Salesforce platform for a home renovation company, and rebuilt the idea from scratch as Trueline.",
};

const homzeWork = [
  "Rebuilt the legacy estimate calculator as modular Apex classes that price from the company's real product catalog, starting with interior painting and flooring.",
  "Designed 3 custom Salesforce objects and the Apex services behind them, used for every interior-trade sale company-wide.",
  "Automated the hand-offs with Flows, from customer profile to estimate, signature, invoice and payment.",
  "Drew new wireframes and rebuilt the screens as Lightning Web Components.",
  "Built a guest-accessible Experience Cloud portal that takes a client from estimate to invoice to receipt, with branded PDF receipts and a client-facing activity log.",
  "Replaced a third-party project management tool with a Salesforce-native system covering signed estimates through contractor invoicing.",
  "Rebuilt project-margin analytics as a role-based widget with separate Accounting and PM views, replacing a manual spreadsheet.",
  "Co-built an integration with an exterior measurement platform, and traced data issues like a deletion deadlock caused by circular lookups.",
];

const principles = [
  {
    title: "Cost and price stay separate.",
    body: "The client system had baked markup into prices, so true cost was never stored and margins couldn't be reported. Every line in Trueline keeps cost and markup apart.",
  },
  {
    title: "Rules live in plain functions.",
    body: "Each business rule is a pure TypeScript function with no React or browser code. A check returns a value or a reason, and the screen shows the reason as written.",
  },
  {
    title: "Money is stored in cents.",
    body: "Integer cents everywhere, so totals never drift from floating-point rounding.",
  },
  {
    title: "Derive, don't store.",
    body: "Totals, balance, paid in full, the document label and margins are all calculated from recorded facts, so they can't fall out of sync.",
  },
];

export default function TruelinePage() {
  return (
    <main className="pt-12">
      <section className="bg-white">
        <div className="max-w-[980px] mx-auto px-5 pt-14 sm:pt-20 text-center">
          <div className="text-left">
            <Link href="/dev#work" className="text-[15px] text-[var(--olive)] hover:underline">
              All work
            </Link>
          </div>
          <p className="display mt-10 text-[28px] text-[var(--olive)]">Homze and Trueline</p>
          <h1 className="display mt-3 text-[44px] sm:text-[72px]">Four apps became one.</h1>
          <p className="mt-6 text-[19px] sm:text-[21px] leading-snug text-[var(--ink-2)] max-w-[720px] mx-auto">
            A home renovation company ran every job across four apps. We folded them into one, inside the CRM it already used. Then I rebuilt the core idea from scratch so anyone can try it.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href={links.trueDemo} target="_blank" rel="noopener noreferrer" className="btn btn-olive">
              Open the live demo
            </a>
            <a href={links.trueSource} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              View the source
            </a>
          </div>
        </div>
        <div className="max-w-[1080px] mx-auto px-5 pt-14 pb-16 sm:pb-24">
          <div className="rounded-[32px] p-5 sm:p-10 bg-[radial-gradient(120%_90%_at_10%_0%,#f4e7a1_0%,transparent_60%),radial-gradient(110%_90%_at_100%_100%,#f2b8c6_0%,transparent_60%),linear-gradient(135deg,#e6efe9,#b9d3c4)]">
          <div className="rounded-[20px] overflow-hidden shadow-[0_30px_60px_-25px_rgba(0,0,0,0.5)]">
          <Image
            src="/images/trueline/documents.webp"
            alt="Trueline's estimate, invoice and paid receipt"
            width={1800}
            height={1021}
            priority
            sizes="(max-width: 1080px) 100vw, 1080px"
            className="w-full h-auto"
          />
          </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[980px] mx-auto px-5 py-20 sm:py-28">
          <dl className="grid gap-6 sm:grid-cols-4 pb-14 border-b border-[var(--hairline)]">
            <div>
              <dt className="text-[13px] text-[var(--ink-2)]">Client</dt>
              <dd className="text-[17px]">Homze, home renovation</dd>
            </div>
            <div>
              <dt className="text-[13px] text-[var(--ink-2)]">Role</dt>
              <dd className="text-[17px]">Salesforce developer, contract</dd>
            </div>
            <div>
              <dt className="text-[13px] text-[var(--ink-2)]">Dates</dt>
              <dd className="text-[17px]">Aug 2025 – Aug 2026</dd>
            </div>
            <div>
              <dt className="text-[13px] text-[var(--ink-2)]">Team</dt>
              <dd className="text-[17px]">Two developers</dd>
            </div>
          </dl>

          <div className="pt-14 grid gap-14 md:grid-cols-2">
            <div>
              <h2 className="display text-[32px] sm:text-[40px]">The problem.</h2>
              <p className="mt-5 text-[19px] leading-relaxed text-[var(--ink)]/85">
                Estimates came out of an external calculator built on hard-to-change legacy code. Signing happened in one app, payments in another, and customer records in Salesforce. Taking a job from quote to payment meant moving through all four, and nobody had a clean view of a job&apos;s margin.
              </p>
            </div>
            <div>
              <h2 className="display text-[32px] sm:text-[40px]">What we built.</h2>
              <p className="mt-5 text-[19px] leading-relaxed text-[var(--ink)]/85">
                One platform inside Salesforce. An estimate is priced from the company&apos;s real catalog, attached to the customer&apos;s profile, sent for e-signature and paid in the same place. Sales reps quote from it, project managers run jobs from it, and accounting bills from it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface)]">
        <div className="max-w-[980px] mx-auto px-5 py-20 sm:py-28">
          <h2 className="display text-[40px] sm:text-[56px]">What I did.</h2>
          <p className="mt-5 text-[19px] text-[var(--ink-2)] max-w-[680px]">
            I owned the interior-trades side of the pipeline.
          </p>
          <ul className="mt-10 border-t border-[var(--hairline)]">
            {homzeWork.map((w) => (
              <li key={w} className="py-5 border-b border-[var(--hairline)] text-[17px] sm:text-[19px] text-[var(--ink)]/85">
                {w}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-[var(--ink-2)]">
            Apex, Lightning Web Components, SOQL, Salesforce Flow, Experience Cloud, Salesforce DX, Python
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1080px] mx-auto px-5 py-20 sm:py-28">
          <div className="max-w-[720px]">
            <h2 className="display text-[40px] sm:text-[56px]">Trueline, the public version.</h2>
            <p className="mt-5 text-[19px] leading-relaxed text-[var(--ink)]/85">
              Client code stays private, so I rebuilt the idea from scratch for Plumbline Renovation Co., a made-up contractor. It runs entirely in the browser and saves to local storage, and you can reset the demo at any time. It contains none of the client&apos;s code, data or branding.
            </p>
          </div>

          <figure className="mt-14">
            <Image
              src="/images/trueline/board.webp"
              alt="Trueline job board"
              width={1410}
              height={600}
              sizes="(max-width: 1080px) 100vw, 1080px"
              className="w-full h-auto rounded-[20px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
            />
            <figcaption className="mt-4 text-[15px] text-[var(--ink-2)] max-w-[720px]">
              The job board. Drag a job to its next stage; moves that break a rule spring back with the reason. It works with a pointer or the keyboard.
            </figcaption>
          </figure>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <figure>
              <Image
                src="/images/trueline/job.webp"
                alt="A signed flooring job with its estimate"
                width={1390}
                height={714}
                sizes="(max-width: 768px) 100vw, 520px"
                className="w-full h-auto rounded-[20px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
              />
              <figcaption className="mt-4 text-[15px] text-[var(--ink-2)]">
                Scope is entered room by room and priced into materials, labor and other. After signing, changes go through adjustments, and a job can&apos;t change stage while one is waiting.
              </figcaption>
            </figure>
            <figure>
              <Image
                src="/images/trueline/margins.webp"
                alt="Margin by job chart"
                width={1390}
                height={660}
                sizes="(max-width: 768px) 100vw, 520px"
                className="w-full h-auto rounded-[20px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
              />
              <figcaption className="mt-4 text-[15px] text-[var(--ink-2)]">
                Margins, forecast against actual for every sold job, with per-trade targets and a PM or Accounting view that hides or shows commission.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface)]">
        <div className="max-w-[980px] mx-auto px-5 py-20 sm:py-28">
          <h2 className="display text-[40px] sm:text-[56px]">How it&apos;s built.</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="bg-white rounded-[28px] p-8">
                <h3 className="text-[21px] font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[17px] text-[var(--ink-2)]">{p.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[17px] text-[var(--ink)]/85">
            Built with Next.js 15, TypeScript in strict mode, Tailwind CSS 4, Zustand, Framer Motion, dnd-kit, Recharts and @react-pdf/renderer. Tested with Vitest and Playwright.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={links.trueDemo} target="_blank" rel="noopener noreferrer" className="btn btn-olive">
              Open the live demo
            </a>
            <a href={links.trueSource} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              View the source
            </a>
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
