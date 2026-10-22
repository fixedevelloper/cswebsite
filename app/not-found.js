import FutxoLayout from "@/Layout/FutxoLayout";
import Link from "next/link";
import { servicesData, servicesOrder } from "@/utility/servicesData";
import "@/components/services/service-page.css";

export const metadata = {
  title: "Page introuvable",
  description: "La page que vous cherchez n'existe pas ou a été déplacée.",
  robots: { index: false, follow: true },
};

const links = [
  ...servicesOrder.map((slug) => ({ href: `/services/${slug}`, label: servicesData[slug].shortTitle })),
  { href: "/nos-solutions", label: "Nos solutions logicielles" },
  { href: "/nos-realisations", label: "Nos réalisations" },
  { href: "/blog", label: "Le blog" },
  { href: "/contact", label: "Nous contacter" },
];

const E4040 = () => {
  return (
    <FutxoLayout>
      <main className="svc">
        <section className="svc-hero">
          <div className="container svc-narrow text-center">
            <p className="svc-404" aria-hidden="true">404</p>
            <h1 className="svc-hero__title">Oups, cette page est introuvable</h1>
            <p className="svc-hero__lead">
              La page que vous cherchez n'existe pas ou a été déplacée. Utilisez la recherche ou l'un des liens ci-dessous pour retrouver votre chemin.
            </p>
            <form action="/blog" method="get" role="search" className="svc-blog-search">
              <input type="search" name="search" placeholder="Rechercher un article" aria-label="Rechercher un article" />
              <button type="submit" className="svc-btn svc-btn--primary">Rechercher</button>
            </form>
            <div className="svc-hero__cta" style={{ justifyContent: "center" }}>
              <Link href="/" className="svc-btn svc-btn--accent">Retour à l'accueil</Link>
            </div>
          </div>
        </section>

        <section className="svc-section svc-section--alt">
          <div className="container">
            <h2 className="svc-h2 text-center">Pages utiles</h2>
            <div className="svc-related">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="svc-related__item">
                  {l.label} <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </FutxoLayout>
  );
};
export default E4040;
