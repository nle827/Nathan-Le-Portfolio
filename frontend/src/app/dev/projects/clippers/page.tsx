import type { Metadata } from "next";
import ProjectDetailsClient, { TechStackCategory } from "../../../components/ProjectDetailsClient";

export const metadata: Metadata = {
  title: "Los Angeles Clippers IT",
  description: "Nathan Le supports venue technology for NBA games and events at Intuit Dome on the LA Clippers IT team.",
};

const about = `I work part time on the LA Clippers' IT team at Intuit Dome. On game days and events, my job is to make sure the systems fans and staff depend on are working before doors open and stay working while people are in the building. That covers POS terminals, ticket scanners and entry gates, badge ID and NFC readers, printers, laptops, iPads and Apple devices, Neat Boards and TVs. During live games I handle Ethernet routing, cabling and network switch configuration for the scorer's table, pair and deploy PixMob wristband systems with the broadcast and game operations teams, and take tickets from departments across the arena in real time.`;

const highlights = [
  "Verify game-day systems before each event, including POS, entry gates, badge ID and NFC readers",
  "Configure network switches and Ethernet for the scorer's table and venue systems during live games",
  "Pair and deploy PixMob wristband systems, coordinating with broadcast and game operations in real time",
  "Provide front-line support across departments, troubleshooting and resolving tickets during events",
];

const techStack: TechStackCategory[] = [
  { heading: "Systems", items: ["POS terminals", "Ticket scanners and entry gates", "Badge ID and NFC readers"] },
  { heading: "Network and devices", items: ["Network switches", "Ethernet routing", "Laptops, iPads and Apple devices", "Neat Boards"] },
];

export default function ClippersPage() {
  return (
    <ProjectDetailsClient
      title="Los Angeles Clippers"
      role="IT Team Member (Part-time)"
      dates="Aug 2025 – Present"
      about={about}
      mainImage="/images/clippers_logo.webp"
      mainImageBg="light"
      imageFitConfig={{ mainImageFit: "contain", galleryFits: [] }}
      highlights={highlights}
      techStack={techStack}
      stackTitle="What I support"
    />
  );
}
