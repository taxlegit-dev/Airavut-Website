import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, pages, siteName, siteUrl } from "@/lib/site";

export const metadata = pageMetadata("home");

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  description: pages.home.description,
  inLanguage: "en-IN"
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={website} />
      <ContentPage slug="home" />
    </>
  );
}
