# Nathan Le · Portfolio

My personal portfolio site, built and designed by me.

**Live site:** [nathan-le-portfolio.vercel.app](https://nathan-le-portfolio.vercel.app)

## What it is

A one-page portfolio with a detail page for each project. It leads with Trueline, my public rebuild of the Salesforce system I worked on at Homze, then my experience and other builds (Talkify, a Yelp data pipeline, a Reddit search engine). Brand and photo work lives on my design portfolio.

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
    page.tsx              Home page (hero, about, work, impact, contact)
    components/           Header, sections, project cards, contact form
    projects/<name>/      One route per project detail page
    data/                 Project and about content kept separate from layout
    utils/animations.ts   Shared Framer Motion variants
  public/                 Images and video used across the site
```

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
