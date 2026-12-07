import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("cookie-policy");

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("cookie-policy")} />
      <ContentPage slug="cookie-policy" />
    </>
  );
}
