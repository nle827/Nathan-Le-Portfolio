import { links } from "../data/projects";

const Footer = () => {
  return (
    <footer className="w-full bg-[var(--surface)] border-t border-black/[0.06]">
      <div className="max-w-[980px] mx-auto px-5 py-8 flex flex-col items-center text-center sm:text-left sm:flex-row gap-4 sm:justify-between text-[12px] text-[var(--ink-2)]">
        <span>© {new Date().getFullYear()} Nathan Le. Designed and built by me.</span>
        <ul className="flex flex-wrap justify-center gap-6">
          <li>
            <a href={`mailto:${links.email}`} className="hover:text-[var(--ink)]">Email</a>
          </li>
          <li>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">LinkedIn</a>
          </li>
          <li>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">GitHub</a>
          </li>
          <li>
            <a href={links.creativePortfolio} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">Design portfolio</a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
