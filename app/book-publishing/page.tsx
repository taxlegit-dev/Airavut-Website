import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata, pages, siteUrl } from "@/lib/site";

const page = pages["book-publishing"];
export const metadata = pageMetadata("book-publishing");

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "It’s A Book Publishing",
  url: new URL(page.path, siteUrl).toString(),
  description: page.description,
  parentOrganization: { "@type": "EducationalOrganization", name: "Airavut Education Ventures Private Limited", url: siteUrl }
};

export default function BookPublishingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd("book-publishing", "ecosystem"), organization]} />
      <ContentPage slug="book-publishing" />
    </>
  );
}
