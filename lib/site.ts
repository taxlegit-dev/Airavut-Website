import type { Metadata } from "next";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://airavut.com";

export const siteName = "Airavut Education Ventures";

/** Default social-sharing image (1200×630). Pages can override it, e.g. the founder portrait. */
export const defaultOgImage = { url: "/media/og-airavut.png", width: 1200, height: 630, alt: "Airavut Education Ventures, integrated performing arts education" };

// Every public page: title (≤ 60 characters), description (≈ 140–160), keywords and the
// breadcrumb label. Drives page metadata, the sitemap and llms.txt.
export const pages = {
  home: {
    slug: "home",
    path: "/",
    name: "Home",
    title: "Airavut Education Ventures | Performing Arts Education",
    description:
      "Airavut connects performing arts learning at Ikigai Schools, assessment and certification through ISPA Awards, and curriculum from It’s A Book Publishing.",
    keywords: ["Airavut Education Ventures", "performing arts education", "performing arts skill development", "music, dance and theatre education", "performing arts certification", "Ikigai Schools", "ISPA Awards", "It’s A Book Publishing"]
  },
  ecosystem: {
    slug: "ecosystem",
    path: "/ecosystem",
    name: "Ecosystem",
    title: "About Airavut | Performing Arts Education Ecosystem",
    description:
      "Who we are and how Airavut connects Ikigai Schools, ISPA Awards and It’s A Book Publishing into one learner journey, from first lesson to certification.",
    keywords: ["about Airavut", "Airavut Education Ventures", "performing arts education ecosystem", "learner journey", "performing arts learning methodology", "performing arts curriculum", "education partnerships"]
  },
  accreditations: {
    slug: "accreditations",
    path: "/accreditations",
    name: "Accreditations",
    title: "Accreditations & ISO Certifications | Airavut",
    description:
      "Airavut’s ISO 21001, ISO 9001 and ISO 45001 certified systems, and exam pathways with Trinity College London, RSL Awards and Prayag Sangeet Samiti.",
    keywords: ["Airavut accreditations", "ISO 21001 education", "ISO 9001", "ISO 45001", "Trinity College London exams", "Rockschool RSL Awards", "Prayag Sangeet Samiti", "performing arts examinations"]
  },
  "ikigai-schools": {
    slug: "ikigai-schools",
    path: "/ikigai-schools",
    name: "Ikigai Schools",
    title: "Ikigai Schools | Music, Dance & Theatre in Delhi & Noida",
    description:
      "Ikigai Schools offers structured training in music, vocals, dance and theatre across Indian and Western disciplines, with schools in New Delhi and Noida.",
    keywords: ["Ikigai Schools", "performing arts school Delhi", "music classes Noida", "dance classes New Delhi", "theatre classes", "Kathak classes", "Bharatanatyam classes", "Hindustani and Western vocals", "piano guitar drums classes", "performing arts training"]
  },
  "ispa-awards": {
    slug: "ispa-awards",
    path: "/ispa-awards",
    name: "ISPA Awards",
    title: "ISPA Awards | Performing Arts Exams & Certification",
    description:
      "ISPA Awards is Airavut’s performing arts examination and certification vertical, building frameworks for skill assessment, grading and certification.",
    keywords: ["ISPA Awards", "performing arts examinations", "music exams", "dance exams", "performing arts certification", "skill assessment", "grading framework", "employment readiness"]
  },
  "book-publishing": {
    slug: "book-publishing",
    path: "/book-publishing",
    name: "It’s A Book Publishing",
    title: "It’s A Book Publishing | Performing Arts Course & Exam Books",
    description:
      "It’s A Book Publishing turns the Airavut methodology into course books, exam books, syllabi and teaching resources for students, educators and institutions.",
    keywords: ["It’s A Book Publishing", "performing arts course books", "music exam books", "performing arts syllabus", "teaching resources", "performing arts curriculum", "Airavut methodology"]
  },
  founder: {
    slug: "founder",
    path: "/leadership/shwetasingh",
    name: "Shweta Singh",
    title: "Shweta Singh | Founder, Airavut & Ikigai Schools",
    description:
      "Shweta Singh, founder of Airavut Education Ventures and Ikigai Schools, brings 16+ years of business leadership and nine years running a performing arts school.",
    keywords: ["Shweta Singh", "Shweta Singh Airavut", "Shweta Singh Ikigai Schools", "founder Airavut Education Ventures", "Principal CEO Ikigai Schools", "performing arts education leader"]
  },
  leadership: {
    slug: "leadership",
    path: "/leadership",
    name: "Leadership",
    title: "Leadership Team | Airavut Education Ventures",
    description:
      "Meet Shweta Singh and Rajiv Thakur, the directors leading Airavut Education Ventures and its performing arts schools, examinations and publishing.",
    keywords: ["Airavut leadership", "Airavut board of directors", "Shweta Singh", "Rajiv Thakur", "Airavut Education Ventures founders"]
  },
  career: {
    slug: "career",
    path: "/career",
    name: "Careers",
    title: "Careers in Performing Arts Education | Airavut",
    description:
      "Work with Airavut and Ikigai Schools: teaching, academic leadership, student relations, operations, events, examinations, publishing and technology roles.",
    keywords: ["performing arts jobs", "music teacher jobs Delhi", "dance teacher jobs Noida", "theatre teacher jobs", "careers at Airavut", "Ikigai Schools careers", "arts education jobs"]
  },
  "talk-to-us": {
    slug: "talk-to-us",
    path: "/talk-to-us",
    name: "Talk to Us",
    title: "Talk to Us | Contact Airavut Education Ventures",
    description:
      "Contact Airavut about Ikigai Schools admissions, ISPA Awards examinations, It’s A Book Publishing, institutional partnerships, media and careers.",
    keywords: ["contact Airavut", "Airavut Education Ventures contact", "performing arts partnerships", "Ikigai Schools admissions", "education partnerships India"]
  },
  "privacy-policy": {
    slug: "privacy-policy",
    path: "/privacy-policy",
    name: "Privacy Policy",
    title: "Privacy Policy | Airavut Education Ventures",
    description:
      "How Airavut Education Ventures collects, uses, shares, retains and protects personal information submitted through airavut.com, and your rights over it.",
    keywords: ["Airavut privacy policy", "Airavut Education Ventures privacy", "personal information", "data protection", "grievance officer"]
  },
  "terms-of-use": {
    slug: "terms-of-use",
    path: "/terms-of-use",
    name: "Terms of Use",
    title: "Terms of Use | Airavut Education Ventures",
    description:
      "The terms that govern use of airavut.com, the corporate website of Airavut Education Ventures, including intellectual property, acceptable use and liability.",
    keywords: ["Airavut terms of use", "Airavut Education Ventures terms", "website terms", "acceptable use", "intellectual property"]
  },
  "cookie-policy": {
    slug: "cookie-policy",
    path: "/cookie-policy",
    name: "Cookie Policy",
    title: "Cookie Policy | Airavut Education Ventures",
    description:
      "How Airavut Education Ventures uses cookies and similar technologies on airavut.com, the types of cookies involved and how to manage your choices.",
    keywords: ["Airavut cookie policy", "cookies", "similar technologies", "cookie choices", "third-party technologies"]
  }
} as const;

export type PageSlug = keyof typeof pages;

/** Policy pages: listed in the sitemap at low priority and linked from the footer. */
export const legalSlugs: readonly PageSlug[] = ["privacy-policy", "terms-of-use", "cookie-policy"];

/** Official contact channels, shared by the footer, contact page and structured data. */
export const whatsappNumber = "+91 92205 53320";
export const whatsappUrl = "https://wa.me/919220553320";
export const linkedInUrl = "https://www.linkedin.com/company/airavut-education-ventures/";

/**
 * Complete metadata for one page: unique title and description, keywords, canonical URL and full
 * Open Graph / Twitter tags. Page-level openGraph replaces the layout's, so every field is set here.
 */
export function pageMetadata(slug: PageSlug, overrides: { type?: "website" | "profile"; image?: { url: string; width: number; height: number; alt: string } } = {}): Metadata {
  const { title, description, path, keywords } = pages[slug];
  const image = overrides.image ?? defaultOgImage;
  return {
    title,
    description,
    keywords: [...keywords],
    alternates: { canonical: path },
    openGraph: { type: overrides.type ?? "website", siteName, locale: "en_IN", title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] }
  };
}

/** BreadcrumbList structured data for an inner page (Home → [parent] → page). */
export function breadcrumbJsonLd(slug: PageSlug, parent?: PageSlug) {
  const trail = [pages.home, ...(parent ? [pages[parent]] : []), pages[slug]];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((page, index) => ({ "@type": "ListItem", position: index + 1, name: page.name, item: new URL(page.path, siteUrl).toString() }))
  };
}
