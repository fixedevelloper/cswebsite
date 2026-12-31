import { SITE_URL } from "./site";

export const organizationLd = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Creativ Solutions",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/images/resources/logo.png`,
    email: "info@cscreativ.com",
    telephone: "+237675066919",
    areaServed: ["CM", "Afrique"],
};

export const serviceLd = (s) => ({
    "@type": "Service",
    "@id": `${SITE_URL}/services/${s.slug}#service`,
    name: s.h1,
    serviceType: s.shortTitle,
    description: s.metaDescription,
    image: `${SITE_URL}${s.image}`,
    url: `${SITE_URL}/services/${s.slug}`,
    provider: { "@id": organizationLd["@id"] },
    areaServed: ["Cameroun", "Afrique"],
});

export const softwareLd = (s) => ({
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}${s.path}#software`,
    name: s.name,
    applicationCategory: "BusinessApplication",
    description: s.description,
    image: `${SITE_URL}${s.image}`,
    url: `${SITE_URL}${s.path}`,
    creator: { "@id": organizationLd["@id"] },
});

export const videoLd = (v) => ({
    "@type": "VideoObject",
    "@id": `${SITE_URL}${v.path}#video`,
    name: v.title,
    description: v.description,
    thumbnailUrl: `${SITE_URL}${v.thumbnail}`,
    uploadDate: v.uploadDate,
    duration: v.duration,
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    inLanguage: "fr",
    publisher: { "@id": organizationLd["@id"] },
});

export const faqLd = (faqs) => ({
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
});

export const breadcrumbLd = (items) => ({
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        item: `${SITE_URL}${it.path}`,
    })),
});

export const graphLd = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes });
