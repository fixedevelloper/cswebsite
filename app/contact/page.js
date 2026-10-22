import FutxoLayout from "@/Layout/FutxoLayout";
import ContactForm from "@/components/contactForm";
import Link from "next/link";
import { generateSEO } from "@/utility/seo";
import { breadcrumbLd, graphLd, organizationLd } from "@/utility/jsonLd";
import { SITE_URL } from "@/utility/site";
import "@/components/services/service-page.css";

export const metadata = generateSEO({
  title: "Contact : devis gratuit, agence digitale à Douala",
  description:
      "Contactez Creativ Solutions à Douala pour votre site web, application ou stratégie digitale : téléphone, WhatsApp, e-mail ou formulaire. Réponse sous 24 h.",
  url: "/contact",
  keywords: ["contact Creativ Solutions", "agence web Douala", "devis site web Cameroun", "contact agence digitale Cameroun"],
});

const WHATSAPP = "https://wa.me/237675066919?text=" + encodeURIComponent("Bonjour, j'ai un projet et je souhaite vous contacter.");

const ld = graphLd(
    {
      ...organizationLd,
      "@type": ["Organization", "ProfessionalService"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Fin goudron Mbangue",
        addressLocality: "Douala",
        addressCountry: "CM",
      },
      contactPoint: [
        { "@type": "ContactPoint", contactType: "customer service", telephone: "+237675066919", email: "info@cscreativ.com", availableLanguage: ["French", "English"] },
      ],
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "18:00" },
      ],
    },
    { "@type": "ContactPage", "@id": `${SITE_URL}/contact#page`, name: "Contact Creativ Solutions", url: `${SITE_URL}/contact` },
    breadcrumbLd([
      { name: "Accueil", path: "/" },
      { name: "Contact", path: "/contact" },
    ])
);

const channels = [
  { title: "WhatsApp", text: "Réponse rapide, idéal pour une première question.", label: "+237 675 066 919", href: WHATSAPP, external: true },
  { title: "Téléphone", text: "Lun – Sam, 8h00 à 18h00.", label: "+237 675 066 919", href: "tel:+237675066919" },
  { title: "E-mail", text: "Pour un brief détaillé ou un cahier des charges.", label: "info@cscreativ.com", href: "mailto:info@cscreativ.com" },
];

export default function ContactPage() {
  return (
      <FutxoLayout>
        <main className="svc">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

          <section className="svc-hero">
            <div className="container svc-narrow text-center">
              <nav aria-label="Fil d'Ariane" className="svc-crumbs">
                <Link href="/">Accueil</Link> <span>/</span> <span aria-current="page">Contact</span>
              </nav>
              <h1 className="svc-hero__title">Contactez notre agence digitale à Douala</h1>
              <p className="svc-hero__lead">
                Un projet de site web, d'application ou de visibilité en ligne ? Parlez-nous-en : consultation gratuite et réponse sous 24 h.
              </p>
            </div>
          </section>

          <section className="svc-section" style={{ paddingTop: 0 }}>
            <div className="container">
              <div className="row g-4">
                {channels.map((ch) => (
                    <div className="col-md-4" key={ch.title}>
                      <article className="svc-card">
                        <h2 className="svc-h3">{ch.title}</h2>
                        <p>{ch.text}</p>
                        <a
                            href={ch.href}
                            className="svc-hub-card__more"
                            {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {ch.label}
                        </a>
                      </article>
                    </div>
                ))}
              </div>
            </div>
          </section>

          <section className="svc-section svc-section--alt">
            <div className="container">
              <div className="row g-5">
                <div className="col-lg-5">
                  <h2 className="svc-h2">Où nous trouver</h2>
                  <address className="svc-text" style={{ fontStyle: "normal" }}>
                    <strong>Creativ Solutions</strong><br />
                    Fin goudron Mbangue<br />
                    Douala, Cameroun
                  </address>
                  <p className="svc-text">
                    <strong>Horaires :</strong><br />
                    Lundi – Samedi : 8h00 à 18h00<br />
                    Dimanche : fermé
                  </p>
                  <div className="svc-hero__cta">
                    <Link href="/demandez-devis" className="svc-btn svc-btn--primary">Demander un devis détaillé</Link>
                  </div>
                </div>
                <div className="col-lg-7">
                  <h2 className="svc-h2">Envoyez-nous un message</h2>
                  <div className="contact-page__right" style={{ padding: 0, boxShadow: "none", background: "transparent" }}>
                    <ContactForm />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="google-map">
            <iframe
                title="Carte Creativ Solutions - Mbangue, Douala"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7959.153835203109!2d9.749797494974803!3d4.106139833470476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10610e6f37f5cea3%3A0x6892441e45529b2a!2zQmFuZ3XDqSwgRG91YWxh!5e0!3m2!1sfr!2scm!4v1768926004286!5m2!1sfr!2scm"
                className="google-map__one"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
          </section>
        </main>
      </FutxoLayout>
  );
}
