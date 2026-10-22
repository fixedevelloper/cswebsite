"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminFetch, TOKEN_COOKIE } from "@/lib/adminApi";

const TTL_SECONDS = 12 * 60 * 60; // aligné sur la durée de vie du jeton côté Laravel

export async function login(_prev, formData) {
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    if (!email || !password) return { error: "Renseignez votre e-mail et votre mot de passe." };

    const { ok, status, data } = await adminFetch("login", { method: "POST", body: { email, password } });
    if (!ok) {
        return { error: data?.message || (status === 0 ? "Impossible de joindre le serveur." : "Connexion impossible."), email };
    }

    const jar = await cookies();
    jar.set(TOKEN_COOKIE, data.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/admin",
        maxAge: TTL_SECONDS,
    });
    redirect("/admin");
}

export async function logout() {
    await adminFetch("logout", { method: "POST" });
    const jar = await cookies();
    jar.delete({ name: TOKEN_COOKIE, path: "/admin" });
    redirect("/admin/login");
}
