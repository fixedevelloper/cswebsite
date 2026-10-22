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
