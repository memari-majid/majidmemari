/** @type {import('next').NextConfig} */
const nextConfig = {
  // Click-through talk slides are standalone pages in public/talks. They are unlisted:
  // not in the menu or sitemap, and marked so search engines skip them.
  async rewrites() {
    return [{ source: "/talks/:slug([a-z0-9-]+)", destination: "/talks/:slug.html" }];
  },
  async headers() {
    return [{ source: "/talks/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] }];
  },
  async redirects() {
    return [
      { source: "/publications", destination: "/projects", permanent: true },
      { source: "/prototypes/:path*", destination: "/projects/:path*", permanent: true },
      { source: "/teaching/cs3410", destination: "/teaching/hci", permanent: true },
      {
        source: "/teaching/cs3410/:path+",
        destination: "/teaching/hci/:path+",
        permanent: true,
      },
      { source: "/teaching/ai-solutions", destination: "/teaching/ai-solutions/overview", permanent: true },
    ];
  },
};
export default nextConfig;
