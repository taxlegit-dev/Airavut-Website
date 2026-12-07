import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { DM_Sans, Poppins } from "next/font/google";
import "swiper/css";
import "swiper/css/effect-fade";
import "./site-theme.css";
import "./globals.css";
import "./motion.css";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SiteInteractions } from "@/components/SiteInteractions";
import { CookieNotice } from "@/components/CookieNotice";
import { linkedInUrl, siteUrl, whatsappNumber, whatsappUrl } from "@/lib/site";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-poppins"
});
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-dm-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Airavut Education Ventures", template: "%s" },
  description: "An integrated performing arts education and skill development platform.",
  openGraph: {
    type: "website",
    siteName: "Airavut Education Ventures",
    locale: "en_IN"
  },
  twitter: { card: "summary_large_image" }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0A1022",
  colorScheme: "dark"
};

const organization = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Airavut Education Ventures Private Limited",
  url: siteUrl,
  email: "learn@airavut.com",
  telephone: whatsappNumber,
  sameAs: [linkedInUrl],
  founder: { "@type": "Person", name: "Shweta Singh" },
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "H-2, Community Centre Road, Sector 116",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201316",
      addressCountry: "IN"
    },
    {
      "@type": "PostalAddress",
      streetAddress: "First Floor, Plot No. 5, Block 1, West Patel Nagar",
      addressLocality: "New Delhi",
      postalCode: "110008",
      addressCountry: "IN"
    }
  ],
  subOrganization: ["Ikigai Schools", "ISPA Awards", "It’s A Book Publishing"].map((name) => ({
    "@type": "Organization",
    name
  }))
};

// Runs before first paint: opts the document into intro choreography (CSS hides the
// intro elements until GSAP takes over) and reveals everything if scripts never arrive.
const motionBoot = `(function(d){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("motion");setTimeout(function(){d.classList.add("motion-failsafe")},3500)})(document.documentElement)`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <a className="wa-float" href={whatsappUrl} rel="noopener" target="_blank" aria-label={`Chat with Airavut on WhatsApp, ${whatsappNumber}`}>
          <svg aria-hidden="true" fill="currentColor" height="28" viewBox="0 0 24 24" width="28"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.43 9.43 0 0 1-4.81-1.32l-.34-.2-3.58.94.96-3.49-.23-.36a9.42 9.42 0 0 1-1.45-5.03c0-5.21 4.24-9.45 9.46-9.45 2.53 0 4.9.99 6.69 2.77a9.4 9.4 0 0 1 2.76 6.69c0 5.21-4.24 9.45-9.45 9.45zm8.05-17.5A11.32 11.32 0 0 0 12.05.67C5.78.67.67 5.77.67 12.05c0 2 .52 3.96 1.52 5.69L.57 23.33l5.72-1.5a11.36 11.36 0 0 0 5.76 1.47h.01c6.27 0 11.38-5.1 11.38-11.38 0-3.04-1.18-5.9-3.34-8.05z"/></svg>
        </a>
        <CookieNotice />
        <SiteInteractions />
        <Script
          id="airavut-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
