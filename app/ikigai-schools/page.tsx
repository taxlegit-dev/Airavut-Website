import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata, pages, siteUrl } from "@/lib/site";

const page = pages["ikigai-schools"];
export const metadata = pageMetadata("ikigai-schools");

const organization = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Ikigai Schools",
  url: new URL(page.path, siteUrl).toString(),
  description: page.description,
    alternateName: "Ikigai Schools of Performing Arts",
    foundingDate: "2025",
    founder: { "@type": "Person", name: "Shweta Singh", url: new URL(pages.founder.path, siteUrl).toString() },
    areaServed: ["New Delhi", "Noida"],
    sameAs: ["https://www.ikigaischools.com/"],
  parentOrganization: { "@type": "EducationalOrganization", name: "Airavut Education Ventures Private Limited", url: siteUrl }
};

export default function IkigaiSchoolsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd("ikigai-schools", "ecosystem"), organization]} />
      <ContentPage slug="ikigai-schools" />
    </>
  );
}
