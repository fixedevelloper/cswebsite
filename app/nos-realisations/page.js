import Breadcrumb from "@/components/Breadcrumb";
import FutxoLayout from "@/Layout/FutxoLayout";
import Link from "next/link";
import {projectData} from "../../utility/projetData";
import React from "react";
import { generateSEO } from "@/utility/seo";

export const metadata = generateSEO({
  title: "Nos réalisations : sites web, e-commerce, applications et SaaS",
  description:
      "Découvrez les sites web, boutiques en ligne, plateformes de réservation, passerelles de paiement et applications SaaS réalisés par Creativ Solutions au Cameroun et en Afrique.",
  url: "/nos-realisations",
  keywords: ["réalisations agence web Cameroun", "portfolio", "application SaaS", "plateforme de réservation", "site e-commerce"],
});


const page = () => {
    return (
        <FutxoLayout>
            <Breadcrumb title="Nos Réalisations" />

            <section
                className="portfolio-two"
                id="portfolio"
                itemScope
                itemType="https://schema.org/CreativeWork"
            >
                <div className="container">
                    <div className="section-title text-center">
                        <span className="section-title__tagline">Nos Réalisations</span>
                        <h2 className="section-title__title">
                            Découvrez nos projets récents <br />
                            pour le Cameroun et l'Afrique
                        </h2>
                    </div>

                    <ul className="list-unstyled row portfolio-two__list portfolio-two__list-row">
                        {projectData.map((item) => (
                            <li
                                key={item.id}
                                className="col-lg-4 col-md-6 col-sm-12 mb-4"
                                itemScope
                                itemType="https://schema.org/CreativeWork"
                            >
                                <div className="portfolio-two__single">
                                    <div
                                        className="portfolio-two__img"
                                        style={{
                                            backgroundImage: `url(/assets/images/solutions/${item.image})`,
                                        }}
                                    >
                                        <div className="portfolio-two__title-box">
                                            <div className="portfolio-two__title-box-inner">
                                                <p className="portfolio-two__sub-title">
                                                    {item.subTitle}
                                                </p>
                                                <h4 className="portfolio-two__title" itemProp="name">
                                                    {item.detailLink ? (
                                                        <Link href={item.detailLink}>
                                                            {item.title}
                                                        </Link>
                                                    ) : item.url ? (
                                                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                                                            {item.title}
                                                        </a>
                                                    ) : item.title}
                                                </h4>
                                                <p
                                                    className="portfolio-two__description"
                                                    itemProp="description"
                                                >
                                                    {item.description}
                                                </p>
                                            </div>

                                            {item.url && !item.detailLink && (
                                                <div className="portfolio-two__arrow">
                                                    <a
                                                        href={item.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label={`Visiter le site ${item.title} (nouvel onglet)`}
                                                    >
                                                        <span className="icon-next" />
                                                    </a>
                                                </div>
                                            )}
                                            {item.detailLink && (
                                                <div className="portfolio-two__arrow">
                                                    <Link
                                                        href={item.detailLink}
                                                        aria-label={`Voir les détails du projet ${item.title}`}
                                                    >
                                                        <span className="icon-next" />
                                                    </Link>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </FutxoLayout>
    );
};

export default page;
