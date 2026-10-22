import Link from "next/link";
import { adminFetch, requireAdmin } from "@/lib/adminApi";

export const metadata = { title: "Tableau de bord" };

export default async function DashboardPage() {
    const user = await requireAdmin();
    const { ok, data: st } = await adminFetch("stats");

    return (
        <>
            <h1 className="adm-title">Bonjour {user.name}</h1>
            <p className="adm-muted">Bienvenue dans l'administration de Creativ Solutions.</p>
            {ok && (
                <div className="adm-stats">
                    <Link href="/admin/devis?status=nouveau" className="adm-stat"><b>{st.devis_new}</b><span>nouveau{st.devis_new > 1 ? "x" : ""} devis</span></Link>
                    <Link href="/admin/devis" className="adm-stat"><b>{st.devis_total}</b><span>devis au total</span></Link>
                    <Link href="/admin/contacts?unread=1" className="adm-stat"><b>{st.contacts_unread}</b><span>message{st.contacts_unread > 1 ? "s" : ""} non lu{st.contacts_unread > 1 ? "s" : ""}</span></Link>
                    <Link href="/admin/commentaires" className="adm-stat"><b>{st.comments_pending}</b><span>commentaire{st.comments_pending > 1 ? "s" : ""} à modérer</span></Link>
                    <Link href="/admin/newsletter" className="adm-stat"><b>{st.newsletter_total}</b><span>inscrit{st.newsletter_total > 1 ? "s" : ""} newsletter</span></Link>
                </div>
            )}
            <div className="adm-card">
                <h2>Administration</h2>
                <p>
                    Devis, contacts, articles, catégories, commentaires, newsletter et profil sont disponibles.
                </p>
            </div>
        </>
    );
}
