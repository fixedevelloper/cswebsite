import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const TOKEN_COOKIE = "admin_token";
// API_URL (serveur uniquement) prime sur NEXT_PUBLIC_API_URL, qui reste le repli
const API = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL;

// Appel à l'API d'administration Laravel, côté serveur uniquement : le jeton reste dans un cookie
// httpOnly et n'est jamais exposé au JavaScript du navigateur.
export async function adminFetch(path, { method = "GET", body, token } = {}) {
    // `body` peut être un objet (JSON) ou un FormData (envoi de fichiers)
    const isForm = typeof FormData !== "undefined" && body instanceof FormData;
    const jar = await cookies();
    const bearer = token ?? jar.get(TOKEN_COOKIE)?.value;

    let res;
    try {
        res = await fetch(`${API}/api/admin/${path}`, {
            method,
            cache: "no-store",
            headers: {
                Accept: "application/json",
                ...(body && !isForm ? { "Content-Type": "application/json" } : {}),
                ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
            },
            body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
        });
    } catch {
        return { ok: false, status: 0, data: { message: "Impossible de joindre le serveur." } };
    }

    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
}

// Utilisateur connecté, ou redirection vers la page de connexion
export async function requireAdmin() {
    const { ok, status, data } = await adminFetch("me");
    if (!ok) {
        redirect(status === 401 || status === 403 ? "/admin/login?expired=1" : "/admin/login?error=1");
    }
    return data.data;
}

// Comme adminFetch, mais une session expirée ou un accès refusé renvoie vers la connexion
export async function adminCall(path, opts) {
    const res = await adminFetch(path, opts);
    if (res.status === 401 || res.status === 403) redirect("/admin/login?expired=1");
    return res;
}

export const formatDate = (iso) =>
    iso
        ? new Date(iso).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Douala" })
        : "";
