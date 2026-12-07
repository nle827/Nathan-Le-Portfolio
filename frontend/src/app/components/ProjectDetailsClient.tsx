import Image from "next/image";
import Link from "next/link";
import ContactCTA from "./ContactCTA";

export type TechStackCategory = {
  heading: string;
  items: string[];
};

export type GalleryItem = {
  type: "image" | "video";
  src: string;
  aspect: "9-16" | "16-9";
  fit: "cover" | "contain" | "fill";
};

type ProjectDetailsProps = {
  title: string;
  role?: string;
  dates?: string;
  url?: string;
  urlLabel?: string;
  about: string;
  mainImage: string;
  mainImageBg?: "dark" | "light";
  imageFitConfig: {
    mainImageFit: "cover" | "contain" | "fill";
    galleryFits: ("cover" | "contain" | "fill")[];
  };
  galleryItems?: GalleryItem[];
  highlights?: string[];
  techStack?: TechStackCategory[];
  galleryCols?: number;
  stackTitle?: string;
};

export default function ProjectDetailsClient({
  title,
  role,
  dates,
  url,
  urlLabel,
  about,
  mainImage,
  mainImageBg = "light",
  imageFitConfig,
  galleryItems = [],
  highlights = [],
  techStack = [],
  galleryCols,
  stackTitle = "Built with",
}: ProjectDetailsProps) {
  const fitClass = (fit: string) =>
    fit === "cover" ? "object-cover" : fit === "fill" ? "object-fill" : "object-contain";

  return (
    <main className="pt-12">
      <section className="bg-white">
        <div className="max-w-[980px] mx-auto px-5 pt-14 pb-16 sm:pt-20">
          <Link href="/dev#work" className="text-[15px] text-[var(--olive)] hover:underline">
            All work
          </Link>
          <h1 className="display mt-6 text-[48px] sm:text-[72px]">{title}</h1>
          {(role || dates) && (
            <p className="mt-3 text-[21px] text-[var(--ink-2)]">
              {[role, dates].filter(Boolean).join(", ")}
            </p>
          )}
          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-olive mt-8">
              {urlLabel ?? "Visit the site"}
            </a>
          )}
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1080px] mx-auto px-5">
          <div
            className={`relative w-full aspect-[16/8] rounded-[28px] overflow-hidden ${
              mainImageBg === "dark" ? "bg-black" : "bg-[var(--surface)]"
            }`}
          >
            <Image
              src={mainImage}
              alt={`${title} cover image`}
              fill
              priority
              sizes="(max-width: 1080px) 100vw, 1080px"
              className={`${fitClass(imageFitConfig.mainImageFit)} ${imageFitConfig.mainImageFit === "contain" ? "p-10" : ""}`}
            />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[980px] mx-auto px-5 py-20 sm:py-24 grid gap-14 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="display text-[32px] sm:text-[40px]">Overview</h2>
            <p className="mt-5 text-[19px] leading-relaxed text-[var(--ink)]/85">{about}</p>

            {highlights.length > 0 && (
              <>
                <h2 className="display mt-14 text-[32px] sm:text-[40px]">Highlights</h2>
                <ul className="mt-5 border-t border-[var(--hairline)]">
                  {highlights.map((point) => (
                    <li key={point} className="py-4 border-b border-[var(--hairline)] text-[17px] text-[var(--ink)]/85">
                      {point}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {techStack.length > 0 && (
            <aside className="bg-[var(--surface)] rounded-[28px] p-8 self-start">
              <h2 className="text-[21px] font-semibold tracking-tight">{stackTitle}</h2>
              <dl className="mt-4 space-y-4">
                {techStack.map((c) => (
                  <div key={c.heading}>
                    <dt className="text-[13px] text-[var(--ink-2)]">{c.heading}</dt>
                    <dd className="text-[17px]">{c.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </div>
      </section>

      {galleryItems.length > 0 && (
        <section className="bg-[var(--surface)]">
          <div
            className={`max-w-[1080px] mx-auto px-5 py-20 grid gap-5 ${
              galleryCols === 1 ? "grid-cols-1" : galleryCols === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
            }`}
          >
            {galleryItems.map((item, index) => (
              <div
                key={item.src}
                className={`relative w-full rounded-[20px] overflow-hidden bg-black ${
                  item.aspect === "9-16" ? "aspect-[9/16]" : "aspect-[16/9]"
                }`}
              >
                {item.type === "image" ? (
                  <Image
                    src={item.src}
                    alt={`${title} image ${index + 1}`}
                    fill
                    sizes={`(max-width: 768px) 100vw, ${Math.round(100 / (galleryCols || 3))}vw`}
                    className={fitClass(item.fit)}
                  />
                ) : (
                  <video src={item.src} controls className={`w-full h-full ${fitClass(item.fit)}`} />
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <ContactCTA />
    </main>
  );
}
