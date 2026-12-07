import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("terms-of-use");

export default function TermsOfUsePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("terms-of-use")} />
      <ContentPage slug="terms-of-use" />
    </>
  );
}
