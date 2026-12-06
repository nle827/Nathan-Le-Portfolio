export const links = {
  trueDemo: "https://trueline-iota.vercel.app",
  trueSource: "https://github.com/nle827/trueline",
  creativePortfolio: "https://nathan-le-portfolio-v2.vercel.app",
  linkedin: "https://www.linkedin.com/in/nathan-le-b56509322",
  github: "https://github.com/nle827",
  email: "nathanale27@gmail.com",
};

export type Work = {
  title: string;
  kind: string;
  years: string;
  line: string;
  image: string;
  imageFit: "cover" | "contain";
  imagePosition?: string;
  gradient: [string, string, string];
  href: string;
  external?: boolean;
};

export const works: Work[] = [
  {
    title: "Los Angeles Clippers",
    kind: "IT Team Member",
    years: "2025 – Now",
    line: "Venue tech for NBA games and events at Intuit Dome.",
    image: "/images/clippers_logo.webp",
    imageFit: "contain",
    gradient: ["#cfe0f5", "#f3f4f7", "#f5c9cf"],
    href: "/projects/clippers",
  },
  {
    title: "Homze and Trueline",
    kind: "Salesforce Developer, plus a public rebuild",
    years: "2025 – 2026",
    line: "Built the Salesforce system a home renovation company runs on, then rebuilt it as Trueline so anyone can try it.",
    image: "/images/trueline/documents.webp",
    imageFit: "cover",
    gradient: ["#f4e7a1", "#f2b8c6", "#c9d39a"],
    href: "/projects/trueline",
  },
  {
    title: "Danny Le Realty",
    kind: "Marketing Specialist",
    years: "2022 – 2023",
    line: "Paid social, listing creative and CRM upkeep for a real estate business.",
    image: "/images/dlr_logo_clear.webp",
    imageFit: "contain",
    gradient: ["#0f1d33", "#2b4a7a", "#8fb3e6"],
    href: "/projects/real_estate",
  },
  {
    title: "Design portfolio",
    kind: "Brand, campaign, photo and video",
    years: "2023 – 2026",
    line: "Shinsei Line, Menacity Clothing and my photography live on my second site.",
    image: "/images/shinsei_static_portrait.webp",
    imageFit: "cover",
    imagePosition: "50% 22%",
    gradient: ["#e9ece0", "#c9d39a", "#8a9560"],
    href: "https://nathan-le-portfolio-v2.vercel.app",
    external: true,
  },
];
