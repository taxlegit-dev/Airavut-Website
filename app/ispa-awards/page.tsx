import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata, pages, siteUrl } from "@/lib/site";

const page = pages["ispa-awards"];
export const metadata = pageMetadata("ispa-awards");

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ISPA Awards",
  url: new URL(page.path, siteUrl).toString(),
  description: page.description,
  parentOrganization: { "@type": "EducationalOrganization", name: "Airavut Education Ventures Private Limited", url: siteUrl }
};

export default function IspaAwardsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd("ispa-awards", "ecosystem"), organization]} />
      <ContentPage slug="ispa-awards" />
    </>
  );
}
