import { adminCall, formatDate } from "@/lib/adminApi";
import { deleteSubscriber } from "@/app/admin/actions-moderation";
import ConfirmButton from "@/components/admin/ConfirmButton";
import Pagination from "@/components/admin/Pagination";

export const metadata = { title: "Newsletter" };

export default async function NewsletterPage({ searchParams }) {
    const sp = await searchParams;
    const q = (sp?.q || "").toString().trim();
    const page = Math.max(parseInt(sp?.page) || 1, 1);

    const params = new URLSearchParams({ page });
    if (q) params.set("q", q);
    const { ok, data } = await adminCall(`newsletter?${params}`);

    const rows = ok ? data.data : [];
    const hrefFor = (p) => {
        const u = new URLSearchParams();
        if (q) u.set("q", q);
        if (p > 1) u.set("page", p);
        const qs = u.toString();
        return qs ? `/admin/newsletter?${qs}` : "/admin/newsletter";
    };

    return (
        <>
            <div className="adm-head">
                <h1 className="adm-title">Newsletter</h1>
                <a href="/admin/api/newsletter-export" className="adm-btn adm-btn--primary">Exporter en CSV</a>
            </div>
            <p className="adm-muted">{data?.counts?.all ?? 0} inscrit{(data?.counts?.all ?? 0) > 1 ? "s" : ""}. Le CSV est importable dans Brevo ou Mailchimp.</p>

            <form method="get" className="adm-search" role="search">
                <input type="search" name="q" defaultValue={q} placeholder="Rechercher une adresse e-mail" aria-label="Rechercher un inscrit" />
                <button type="submit" className="adm-btn adm-btn--primary">Rechercher</button>
            </form>

            {!ok && <p className="adm-alert adm-alert--error">Impossible de charger les inscrits.</p>}

            <div className="adm-card adm-table-wrap">
                <table className="adm-table">
                    <thead><tr><th>Adresse e-mail</th><th>Inscrit le</th><th><span className="sr-only">Actions</span></th></tr></thead>
                    <tbody>
                        {rows.map((s) => (
                            <tr key={s.id}>
                                <td data-label="E-mail"><a href={`mailto:${s.email}`}>{s.email}</a></td>
                                <td data-label="Inscrit le">{formatDate(s.created_at)}</td>
                                <td data-label="">
                                    <form action={deleteSubscriber.bind(null, s.id)}>
                                        <ConfirmButton message={`Désinscrire ${s.email} ? (suppression définitive)`} className="adm-btn adm-btn--danger">Supprimer</ConfirmButton>
                                    </form>
                                </td>
                            </tr>
                        ))}
                        {ok && rows.length === 0 && <tr><td colSpan={3} className="adm-empty">Aucun inscrit.</td></tr>}
                    </tbody>
                </table>
            </div>
            {ok && <Pagination page={data.meta.current_page} lastPage={data.meta.last_page} total={data.meta.total} hrefFor={hrefFor} />}
        </>
    );
}
