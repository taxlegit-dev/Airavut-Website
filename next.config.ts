import type { NextConfig } from "next";

// Ikigai vertical domains (see lib/verticals.ts). Fail the build early on a malformed value
// instead of silently falling back to the built-in coming-soon page.
for (const env of ["IKIGAI_EXAMS_URL", "IKIGAI_PUBLISHING_URL"]) {
  const value = process.env[env]?.trim();
  if (!value) continue;
  const url = URL.canParse(value) ? new URL(value) : null;
  if (!url || (url.protocol !== "https:" && url.protocol !== "http:")) throw new Error(`${env} must be a full http(s) URL, e.g. https://example.com`);
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    serverActions: { bodySizeLimit: "12mb" },
    agentUpgrade: "security",
  },
  async redirects() {
    return [
      // Vertical renames: Ikigai Exams -> ISPA Awards, Ikigai Publishing -> It's A Book Publishing.
      { source: "/exams", destination: "/ispa-awards", permanent: true },
      { source: "/ikigai-exams", destination: "/ispa-awards", permanent: true },
      { source: "/ispa", destination: "/ispa-awards", permanent: true },
      { source: "/publishing", destination: "/book-publishing", permanent: true },
      { source: "/ikigai-publishing", destination: "/book-publishing", permanent: true },
      // Founder profile moved under Leadership.
      { source: "/founder", destination: "/leadership/shwetasingh", permanent: true },
      // TEMPORARY (non-permanent, so browsers do not cache them): the homepage already links to
      // these final URLs. Remove each entry when its dedicated page is built.
      { source: "/about", destination: "/ecosystem#ecosystem-about", permanent: false }
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "X-Frame-Options", value: "DENY" }
        ]
      }
    ];
  }
};

export default nextConfig;
