import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("talk-to-us");

export default function TalkToUsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("talk-to-us")} />
      <ContentPage slug="talk-to-us" />
    </>
  );
}
