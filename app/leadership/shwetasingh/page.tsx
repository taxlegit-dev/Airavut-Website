import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata, pages, siteUrl } from "@/lib/site";

const page = pages.founder;
const linkedIn = "https://www.linkedin.com/in/shweta-singh-50753158/";
const photo = { url: "/media/shweta-singh.jpg", width: 920, height: 920, alt: "Shweta Singh, Founder and Director of Airavut Education Ventures" };

export const metadata = pageMetadata("founder", { type: "profile", image: photo });

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shweta Singh",
  jobTitle: ["Founder & Director, Airavut Education Ventures", "Founder & Principal CEO, Ikigai Schools"],
  description: page.description,
  url: new URL(page.path, siteUrl).toString(),
  image: new URL(photo.url, siteUrl).toString(),
  sameAs: [linkedIn],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Management Education Research Institute (MERI), New Delhi" },
    { "@type": "CollegeOrUniversity", name: "Mahant Darshan Das Mahila College" }
  ],
  knowsAbout: ["Performing arts education", "Business development", "Sales leadership", "Team leadership", "Entrepreneurship"],
  worksFor: [
    { "@type": "EducationalOrganization", name: "Airavut Education Ventures Private Limited", url: siteUrl, founder: { "@type": "Person", name: "Shweta Singh" } },
    { "@type": "EducationalOrganization", name: "Ikigai Schools", url: new URL("/ikigai-schools", siteUrl).toString(), foundingDate: "2025", founder: { "@type": "Person", name: "Shweta Singh" } }
  ]
};

export default function FounderPage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd("founder", "leadership"), person]} />
      <ContentPage slug="founder" />
    </>
  );
}
