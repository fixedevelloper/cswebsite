import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { adminCall, formatDate } from "@/lib/adminApi";
import { deleteDevis, updateDevisStatus } from "@/app/admin/actions-inbox";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { DEVIS_STATUS as STATUS } from "@/lib/adminLabels";

export const metadata = { title: "Détail du devis" };

export default async function DevisDetail({ params }) {
    const { id } = await params;
    const { ok, status, data } = await adminCall(`devis/${encodeURIComponent(id)}`);
    if (status === 404) notFound();
    if (!ok) return <p className="adm-alert adm-alert--error">Impossible de charger ce devis.</p>;
    const d = data.data;

    return (
        <>
            <p><Link href="/admin/devis" className="adm-back">← Tous les devis</Link></p>
            <h1 className="adm-title">Devis de {d.name}</h1>
            <p className="adm-muted">Reçu le {formatDate(d.created_at)}</p>

            <div className="adm-grid">
                <section className="adm-card">
                    <h2>Projet</h2>
                    <dl className="adm-dl">
                        <dt>Type de projet</dt><dd>{d.project_type}</dd>
                        <dt>Budget estimatif</dt><dd>{d.budget || "—"}</dd>
                        <dt>Délai souhaité</dt><dd>{d.deadline || "—"}</dd>
                        {d.company && (<><dt>Société</dt><dd>{d.company}</dd></>)}
                        {d.source && (<><dt>Page d'origine</dt><dd>{d.source}</dd></>)}
                    </dl>

                    {d.details?.length > 0 && (
                        <>
                            <h3>Détails du projet</h3>
                            <dl className="adm-dl">
                                {d.details.map((x) => (
                                    <React.Fragment key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd></React.Fragment>
                                ))}
                            </dl>
                        </>
                    )}

                    {d.description && (
                        <>
                            <h3>Description</h3>
                            <p className="adm-pre">{d.description}</p>
                        </>
                    )}
                </section>

                <aside className="adm-card">
                    <h2>Client</h2>
                    <dl className="adm-dl">
                        <dt>Nom</dt><dd>{d.name}</dd>
                        <dt>E-mail</dt><dd><a href={`mailto:${d.email}?subject=${encodeURIComponent("Votre demande de devis – Creativ Solutions")}`}>{d.email}</a></dd>
                        <dt>Téléphone</dt><dd>{d.phone ? <a href={`tel:${d.phone}`}>{d.phone}</a> : "—"}</dd>
                    </dl>
                    <p className="adm-actions">
                        <a href={`mailto:${d.email}?subject=${encodeURIComponent("Votre demande de devis – Creativ Solutions")}`} className="adm-btn adm-btn--primary">Répondre par e-mail</a>
                        {d.phone && <a href={`https://wa.me/${d.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="adm-btn adm-btn--line">WhatsApp</a>}
                    </p>

                    <h3>Statut</h3>
                    <form action={updateDevisStatus.bind(null, d.id)} className="adm-inline">
                        <select name="status" defaultValue={d.status} aria-label="Statut du devis">
                            {Object.entries(STATUS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
                        </select>
                        <button type="submit" className="adm-btn adm-btn--primary">Enregistrer</button>
                    </form>

                    <form action={deleteDevis.bind(null, d.id)} className="adm-danger">
                        <ConfirmButton message="Supprimer définitivement ce devis ?" className="adm-btn adm-btn--danger">Supprimer</ConfirmButton>
                    </form>
                </aside>
            </div>
        </>
    );
}
