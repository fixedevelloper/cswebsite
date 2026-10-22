"use client";
import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export default function LoginForm({ notice }) {
    const [state, action, pending] = useActionState(login, null);

    return (
        <form action={action} className="adm-form" noValidate>
            {(state?.error || notice) && (
                <p className={`adm-alert ${state?.error ? "adm-alert--error" : "adm-alert--info"}`} role="alert">
                    {state?.error || notice}
                </p>
            )}
            <label htmlFor="email">Adresse e-mail</label>
            <input id="email" name="email" type="email" autoComplete="username" defaultValue={state?.email || ""} required autoFocus />
            <label htmlFor="password">Mot de passe</label>
            <input id="password" name="password" type="password" autoComplete="current-password" required />
            <button type="submit" className="adm-btn adm-btn--primary" disabled={pending}>
                {pending ? "Connexion…" : "Se connecter"}
            </button>
        </form>
    );
}
