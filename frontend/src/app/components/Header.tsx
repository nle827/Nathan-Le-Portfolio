import Link from "next/link";

const navLinks = [
  { label: "Work", href: "/dev#work" },
  { label: "Skills", href: "/dev#skills" },
  { label: "Contact", href: "/dev#contact" },
];

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">
      <div className="max-w-[1080px] mx-auto px-4 sm:px-5 h-16 flex items-center justify-between">
        <Link
          href="/dev"
          className="frost pointer-events-auto rounded-full px-4 py-2 text-[14px] font-semibold tracking-tight text-[var(--ink)]"
        >
          Nathan Le
        </Link>
        <nav aria-label="Main" className="pointer-events-auto flex items-center gap-1.5">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="frost rounded-full px-3.5 py-2 text-[14px] text-[var(--ink)]/85 hover:text-[var(--ink)] transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
