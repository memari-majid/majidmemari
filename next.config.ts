/** @type {import('next').NextConfig} */
const nextConfig = {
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
