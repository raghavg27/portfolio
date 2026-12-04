/** @type {import('next').NextConfig} */
const nextConfig = {
  // Without this, opening the dev server on a LAN address (phone testing,
  // another machine) blocks every /_next/ chunk as cross-origin. The CSS still
  // lands, so `.reveal { opacity: 0 }` sticks and the page renders blank below
  // the masthead. Dev-only; ignored by the production build.
  allowedDevOrigins: ["192.168.0.146", "*.local", "*.localhost"],
  async redirects() {
    // Recruiters guess /cv as often as /resume.
    return [
      { source: "/cv", destination: "/resume", permanent: true },
      // The site moved to its own domain. Keep every old link working.
      {
        source: "/:path*",
        has: [{ type: "host", value: "build-with-raghav.vercel.app" }],
        destination: "https://raghavbuilds.online/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
