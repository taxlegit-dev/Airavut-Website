import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("ecosystem");

export default function EcosystemPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("ecosystem")} />
      <ContentPage slug="ecosystem" />
    </>
  );
}
