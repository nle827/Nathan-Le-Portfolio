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
  gradient: [string, string, string];
  href: string;
  external?: boolean;
};

export const works: Work[] = [
  {
    title: "Trueline",
    kind: "Case study and live demo",
    years: "2026",
    line: "One job from estimate to invoice to paid receipt. My public rebuild of the Homze system.",
    image: "/images/trueline/documents.webp",
    imageFit: "cover",
    gradient: ["#f4e7a1", "#f2b8c6", "#c9d39a"],
    href: "/projects/trueline",
  },
  {
    title: "Homze",
    kind: "Salesforce Developer",
    years: "2025 – 2026",
    line: "Built the Salesforce system a home renovation company runs on.",
    image: "/images/homze_logo.webp",
    imageFit: "contain",
    gradient: ["#1f2a1a", "#5b6a2c", "#2f3d5c"],
    href: "/projects/trueline",
  },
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
    image: "/images/shinsei_cover.webp",
    imageFit: "cover",
    gradient: ["#e9ece0", "#c9d39a", "#8a9560"],
    href: "https://nathan-le-portfolio-v2.vercel.app",
    external: true,
  },
];
