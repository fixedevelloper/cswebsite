import Image from "next/image";
import Link from "next/link";
import { projectData } from "@/utility/projetData";

const FEATURED_IDS = [6, 7, 8, 10, 9, 1];

// Sélection de réalisations ; la liste complète est sur /nos-realisations
export default function RealisationsGrid({ title = "Nos réalisations récentes" }) {
    const projects = FEATURED_IDS.map((id) => projectData.find((p) => p.id === id)).filter((p) => p?.isActive);

    return (
        <section className="svc-section svc-section--alt" id="realisations">
            <div className="container">
                <h2 className="svc-h2 text-center">{title}</h2>
                <div className="row g-4 mt-2">
                    {projects.map((p) => (
                        <div className="col-md-6 col-lg-4" key={p.id}>
                            <article className="svc-project">
                                <div className="svc-project__img">
                                    <Image src={`/assets/images/solutions/${p.image}`} alt={`Projet ${p.title} réalisé par Creativ Solutions`} width={640} height={360} sizes="(max-width: 768px) 100vw, 33vw" />
                                </div>
                                <div className="svc-project__body">
                                    <span className="svc-project__tag">{p.subTitle}</span>
                                    <h3 className="svc-h3">{p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">{p.title}</a> : p.title}</h3>
                                    <p>{p.description}</p>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
                <p className="text-center mt-4">
                    <Link href="/nos-realisations" className="svc-btn svc-btn--ghost">Voir toutes nos réalisations</Link>
                </p>
            </div>
        </section>
    );
}
