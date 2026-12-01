import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("accreditations");

export default function AccreditationsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("accreditations")} />
      <ContentPage slug="accreditations" />
    </>
  );
}
