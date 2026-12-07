# Nathan Le · Portfolio

My personal portfolio site, built and designed by me.

**Live site:** [nathan-le-portfolio.vercel.app](https://nathan-le-portfolio.vercel.app)

## What it is

One site with two portfolios behind a front door:

| Address | What's there |
|---|---|
| `/` | Front door: my name, one line, contact, and two doors |
| `/dev` | Developer portfolio: Trueline, Homze, the Clippers and other builds |
| `/design` | Design portfolio: Shinsei Line, Menacity, the Lantern cafe concept, photo and video |

When I apply for a role, I send the link that fits: `/dev` for developer and IT roles, `/design` for creative ones.

## Stack

- **Next.js 15** (App Router) with **React 19** and **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for page and scroll animations
- **EmailJS** and **Google reCAPTCHA** for the contact form
- Deployed on **Vercel**

## How it's organized

```
frontend/
  src/app/
    page.tsx              Front door (/)
    home.module.css       Front door styles
    layout.tsx            Root layout shared by every Next.js page
    dev/
      layout.tsx          Developer header, footer and page titles
      page.tsx            Developer home (/dev)
      projects/<name>/    One route per project (/dev/projects/<name>)
    components/           Header, footer, project list, contact pieces
    data/                 Project and skills content kept separate from layout
    styles/globals.css    Colors, type, buttons, paper grain
  public/
    images/, videos/      Media for the front door and /dev
    design/               The design portfolio, plain HTML/CSS/JS (/design)
      assets/             Its styles and script
      lantern/            The Lantern cafe concept site (/design/lantern)
      images/web/, video/web/   Optimized media (originals stay local, see below)
  tools/design/           Image and capture scripts for the design site
  next.config.ts          Redirects and clean URLs for /design, old /projects links
```

### Design site media

Original photos and video exports stay on my computer and aren't committed. Drop an original into
`frontend/public/design/images/<project>/` and run `npm run design:images` (from `frontend/`) to write
the web versions into `images/web/`. Only `images/web/` and `video/web/` are committed.

### Old links

`/projects/<name>` redirects to `/dev/projects/<name>`, so links on older resumes keep working.

Project content lives in `src/app/data/` so I can update copy without touching components.

## Running it locally

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:3000.

## Notes

The current version is an Apple-inspired redesign: white and light-gray sections, large system-font headlines, and olive as the accent color. I use AI tools like Claude as part of my development workflow.
