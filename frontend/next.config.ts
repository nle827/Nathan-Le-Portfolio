import type { NextConfig } from "next";

// One site, three parts:
//   /         the front door (src/app/page.tsx)
//   /dev      the developer portfolio (src/app/dev)
//   /design   the design portfolio, static HTML in public/design
const designPages = ["cafe", "menacity", "shinsei", "trueline"];
const lanternPages = ["menu", "order", "visit", "board"];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Old developer links (resumes, LinkedIn) keep working
      { source: "/projects/:slug*", destination: "/dev/projects/:slug*", permanent: true },
      // Design site: one canonical address per page
      { source: "/design/index.html", destination: "/design", permanent: true },
      ...designPages.map((p) => ({ source: `/design/${p}.html`, destination: `/design/${p}`, permanent: true })),
      { source: "/design/homze", destination: "/design/trueline", permanent: true },
      { source: "/design/lantern/index.html", destination: "/design/lantern", permanent: true },
    ];
  },

  async rewrites() {
    return [
      // design/index.html sets <base href="/design/"> so its relative paths work at /design
      { source: "/design", destination: "/design/index.html" },
      ...designPages.map((p) => ({ source: `/design/${p}`, destination: `/design/${p}.html` })),
      { source: "/design/lantern", destination: "/design/lantern/index.html" },
      ...lanternPages.map((p) => ({ source: `/design/lantern/${p}`, destination: `/design/lantern/${p}.html` })),
    ];
  },
};

export default nextConfig;
