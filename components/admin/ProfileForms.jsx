"use client";
import { useActionState } from "react";
import { changePassword, removeAvatar, updateProfile, uploadAvatar } from "@/app/admin/actions-profile";

const Msg = ({ state }) =>
    state?.error ? <p className="adm-alert adm-alert--error" role="alert">{state.error}</p>
        : state?.success ? <p className="adm-alert adm-alert--info" role="status">{state.success}</p> : null;

export function InfoForm({ user }) {
    const [state, action, pending] = useActionState(updateProfile, null);
    const v = state?.values ?? user;
    return (
        <form action={action} className="adm-form" key={state?.success ? "ok" : "form"}>
            <Msg state={state} />
            <label htmlFor="name">Nom</label>
            <input id="name" name="name" defaultValue={v.name ?? ""} required maxLength={255} autoComplete="name" />
            <label htmlFor="email">Adresse e-mail</label>
            <input id="email" name="email" type="email" defaultValue={v.email ?? ""} required maxLength={255} autoComplete="email" />
            <label htmlFor="phone">Téléphone</label>
            <input id="phone" name="phone" defaultValue={v.phone ?? ""} maxLength={20} autoComplete="tel" />
            <button type="submit" className="adm-btn adm-btn--primary" disabled={pending}>{pending ? "Enregistrement…" : "Enregistrer"}</button>
        </form>
    );
}

export function AvatarForm({ user }) {
    const [state, action, pending] = useActionState(uploadAvatar, null);
    return (
        <div className="adm-avatar">
            {user.avatar ? <img src={user.avatar} alt="" width={96} height={96} /> : <span className="adm-avatar__fallback" aria-hidden="true">{(user.name || "?").slice(0, 1).toUpperCase()}</span>}
            <form action={action} className="adm-form">
                <Msg state={state} />
                <input type="file" name="photo" accept="image/png,image/jpeg,image/webp" aria-label="Nouvelle photo de profil" required />
                <small className="adm-muted">JPG, PNG ou WebP, 2 Mo max.</small>
                <button type="submit" className="adm-btn adm-btn--primary" disabled={pending}>{pending ? "Envoi…" : "Changer la photo"}</button>
            </form>
            {user.avatar && <form action={removeAvatar}><button type="submit" className="adm-btn adm-btn--line">Retirer la photo</button></form>}
        </div>
    );
}

export function PasswordForm() {
    const [state, action, pending] = useActionState(changePassword, null);
    return (
        <form action={action} className="adm-form" key={state?.success ? "ok" : "form"}>
            <Msg state={state} />
            <label htmlFor="current_password">Mot de passe actuel</label>
            <input id="current_password" name="current_password" type="password" autoComplete="current-password" required />
            <label htmlFor="password">Nouveau mot de passe <small>(8 caractères minimum)</small></label>
            <input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} />
            <label htmlFor="password_confirmation">Confirmer le nouveau mot de passe</label>
            <input id="password_confirmation" name="password_confirmation" type="password" autoComplete="new-password" required minLength={8} />
            <button type="submit" className="adm-btn adm-btn--primary" disabled={pending}>{pending ? "Modification…" : "Modifier le mot de passe"}</button>
        </form>
    );
}
