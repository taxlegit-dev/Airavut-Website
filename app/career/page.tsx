import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("career");

export default function CareerPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("career")} />
      <ContentPage slug="career" />
    </>
  );
}
