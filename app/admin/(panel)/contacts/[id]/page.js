import Link from "next/link";
import { notFound } from "next/navigation";
import { adminCall, formatDate } from "@/lib/adminApi";
import { deleteContact, setContactRead } from "@/app/admin/actions-inbox";
import ConfirmButton from "@/components/admin/ConfirmButton";

export const metadata = { title: "Message" };

export default async function ContactDetail({ params }) {
    const { id } = await params;
    const { ok, status, data } = await adminCall(`contacts/${encodeURIComponent(id)}`);
    if (status === 404) notFound();
    if (!ok) return <p className="adm-alert adm-alert--error">Impossible de charger ce message.</p>;
    let c = data.data;

    // Ouvrir un message le marque comme lu (le menu se met à jour à la prochaine navigation)
    if (!c.is_read) await adminCall(`contacts/${c.id}`, { method: "PATCH", body: { is_read: true } });

    const subject = `Re: ${c.subject}`;

    return (
        <>
            <p><Link href="/admin/contacts" className="adm-back">← Tous les messages</Link></p>
            <h1 className="adm-title">{c.subject}</h1>
            <p className="adm-muted">De {c.name} · {formatDate(c.created_at)}</p>

            <div className="adm-grid">
                <section className="adm-card">
                    <h2>Message</h2>
                    <p className="adm-pre">{c.message}</p>
                </section>

                <aside className="adm-card">
                    <h2>Expéditeur</h2>
                    <dl className="adm-dl">
                        <dt>Nom</dt><dd>{c.name}</dd>
                        <dt>E-mail</dt><dd><a href={`mailto:${c.email}?subject=${encodeURIComponent(subject)}`}>{c.email}</a></dd>
                        <dt>Téléphone</dt><dd>{c.phone ? <a href={`tel:${c.phone}`}>{c.phone}</a> : "—"}</dd>
                    </dl>
                    <p className="adm-actions">
                        <a href={`mailto:${c.email}?subject=${encodeURIComponent(subject)}`} className="adm-btn adm-btn--primary">Répondre par e-mail</a>
                        {c.phone && <a href={`https://wa.me/${c.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="adm-btn adm-btn--line">WhatsApp</a>}
                    </p>
                    <form action={setContactRead.bind(null, c.id, false)} className="adm-inline">
                        <button type="submit" className="adm-btn adm-btn--line">Marquer comme non lu</button>
                    </form>
                    <form action={deleteContact.bind(null, c.id)} className="adm-danger">
                        <ConfirmButton message="Supprimer définitivement ce message ?" className="adm-btn adm-btn--danger">Supprimer</ConfirmButton>
                    </form>
                </aside>
            </div>
        </>
    );
}
