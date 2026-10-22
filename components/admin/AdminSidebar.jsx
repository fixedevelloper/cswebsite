"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { logout } from "@/app/admin/actions";

// Sections livrées au fil des étapes : "soon" = pas encore disponible
const NAV = [
    { href: "/admin", label: "Tableau de bord" },
    { href: "/admin/devis", label: "Devis", badge: "devis_new" },
    { href: "/admin/contacts", label: "Contacts", badge: "contacts_unread" },
    { href: "/admin/articles", label: "Articles" },
    { href: "/admin/categories", label: "Catégories et tags" },
    { href: "/admin/commentaires", label: "Commentaires", badge: "comments_pending" },
    { href: "/admin/newsletter", label: "Newsletter" },
    { href: "/admin/profil", label: "Profil" },
];

export default function AdminSidebar({ user, stats = {} }) {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const todo = (stats.devis_new || 0) + (stats.contacts_unread || 0) + (stats.comments_pending || 0);

    // Le menu mobile se ferme à chaque navigation et avec Échap ; la page ne défile pas derrière
    useEffect(() => { setOpen(false); }, [pathname]);
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
        document.addEventListener("keydown", onKey);
        document.body.classList.add("adm-noscroll");
        return () => { document.removeEventListener("keydown", onKey); document.body.classList.remove("adm-noscroll"); };
    }, [open]);

    return (
        <>
        <header className="adm-topbar">
            <button type="button" className="adm-topbar__btn" onClick={() => setOpen(true)} aria-label="Ouvrir le menu" aria-expanded={open} aria-controls="adm-menu">
                <span aria-hidden="true">☰</span>
                {todo > 0 && <span className="adm-topbar__dot" aria-label={`${todo} élément${todo > 1 ? "s" : ""} à traiter`}>{todo}</span>}
            </button>
            <span className="adm-topbar__title">Administration</span>
        </header>
        {open && <div className="adm-overlay" onClick={() => setOpen(false)} aria-hidden="true" />}
        <aside id="adm-menu" className={`adm-side${open ? " is-open" : ""}`}>
            <button type="button" className="adm-side__close" onClick={() => setOpen(false)} aria-label="Fermer le menu">✕</button>
            <div className="adm-side__brand">Creativ Solutions<small>Administration</small></div>
            <nav aria-label="Administration">
                <ul>
                    {NAV.map((item) => (
                        <li key={item.href}>
                            {item.soon ? (
                                <span className="adm-side__link adm-side__link--soon" aria-disabled="true">{item.label}<em>bientôt</em></span>
                            ) : (
                                <Link href={item.href} className={`adm-side__link${pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href)) ? " is-active" : ""}`}>{item.label}{stats[item.badge] > 0 && <span className="adm-side__badge" aria-label={`${stats[item.badge]} à traiter`}>{stats[item.badge]}</span>}</Link>
                            )}
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="adm-side__user">
                {user.avatar && <img src={user.avatar} alt="" width={40} height={40} className="adm-side__avatar" />}
                <strong>{user.name}</strong>
                <span>{user.email}</span>
                <form action={logout}><button type="submit" className="adm-btn adm-btn--ghost">Se déconnecter</button></form>
                <Link href="/" target="_blank" rel="noopener" className="adm-side__site">Voir le site ↗</Link>
            </div>
        </aside>
        </>
    );
}
