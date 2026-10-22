import Link from "next/link";
import { adminCall, formatDate } from "@/lib/adminApi";
import Pagination from "@/components/admin/Pagination";

export const metadata = { title: "Contacts" };

export default async function ContactsPage({ searchParams }) {
    const sp = await searchParams;
    const unread = sp?.unread === "1";
    const q = (sp?.q || "").toString().trim();
    const page = Math.max(parseInt(sp?.page) || 1, 1);

    const params = new URLSearchParams({ page });
    if (unread) params.set("unread", "1");
    if (q) params.set("q", q);
    const { ok, data } = await adminCall(`contacts?${params}`);

    const rows = ok ? data.data : [];
    const counts = data?.counts || {};
    const hrefFor = (p, u = unread) => {
        const x = new URLSearchParams();
        if (u) x.set("unread", "1");
        if (q) x.set("q", q);
        if (p > 1) x.set("page", p);
        const qs = x.toString();
        return qs ? `/admin/contacts?${qs}` : "/admin/contacts";
    };

    return (
        <>
            <h1 className="adm-title">Messages de contact</h1>

            <nav className="adm-tabs" aria-label="Filtrer les messages">
                <Link href={hrefFor(1, false)} className={!unread ? "is-active" : ""}>Tous <b>{counts.all ?? 0}</b></Link>
                <Link href={hrefFor(1, true)} className={unread ? "is-active" : ""}>Non lus <b>{counts.unread ?? 0}</b></Link>
            </nav>

            <form method="get" className="adm-search" role="search">
                {unread && <input type="hidden" name="unread" value="1" />}
                <input type="search" name="q" defaultValue={q} placeholder="Rechercher (nom, e-mail, objet, message…)" aria-label="Rechercher un message" />
                <button type="submit" className="adm-btn adm-btn--primary">Rechercher</button>
            </form>

            {!ok && <p className="adm-alert adm-alert--error">Impossible de charger les messages.</p>}

            <div className="adm-card adm-table-wrap">
                <table className="adm-table">
                    <thead>
                        <tr><th>Date</th><th>Expéditeur</th><th>Objet</th></tr>
                    </thead>
                    <tbody>
                        {rows.map((c) => (
                            <tr key={c.id} className={c.is_read ? "" : "is-unread"}>
                                <td data-label="Date">{formatDate(c.created_at)}</td>
                                <td data-label="Expéditeur"><Link href={`/admin/contacts/${c.id}`}><strong>{c.name}</strong></Link><br /><span className="adm-muted">{c.email}</span></td>
                                <td data-label="Objet">{!c.is_read && <span className="adm-dot" title="Non lu" />}{c.subject}</td>
                            </tr>
                        ))}
                        {ok && rows.length === 0 && <tr><td colSpan={3} className="adm-empty">Aucun message.</td></tr>}
                    </tbody>
                </table>
            </div>

            {ok && <Pagination page={data.meta.current_page} lastPage={data.meta.last_page} total={data.meta.total} hrefFor={hrefFor} />}
        </>
    );
}
