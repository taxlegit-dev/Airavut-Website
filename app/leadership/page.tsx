import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("leadership");

export default function LeadershipPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("leadership")} />
      <ContentPage slug="leadership" />
    </>
  );
}
