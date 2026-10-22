"use client";
import React, { useState } from "react";

const CommentForm = ({ postId }) => {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        setLoading(true);
        setStatus(null);

        const formData = {
            post_id: postId,
            name: form.name.value,
            email: form.email.value,
            message: form.message.value,
        };

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/comments`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(res.status === 429 ? "Trop de tentatives. Réessayez plus tard." : data.message || "Erreur lors de l'envoi du commentaire.");
            }

            setStatus({ type: "success", message: "Merci ! Votre commentaire a bien été reçu : il sera publié après validation." });
            form.reset();
        } catch (err) {
            setStatus({ type: "error", message: err instanceof TypeError ? "Impossible de joindre le serveur. Vérifiez votre connexion." : err.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="svc-comment-form">
            <h3 className="svc-h3">Laisser un commentaire</h3>
            <p className="svc-muted">Votre adresse e-mail ne sera pas publiée. Les commentaires sont publiés après validation.</p>

            {status && (
                <p className={`svc-form-msg svc-form-msg--${status.type}`} role={status.type === "error" ? "alert" : "status"}>
                    {status.message}
                </p>
            )}

            <label htmlFor="c-name">Nom</label>
            <input id="c-name" type="text" name="name" autoComplete="name" required maxLength={255} />
            <label htmlFor="c-email">Adresse e-mail</label>
            <input id="c-email" type="email" name="email" autoComplete="email" required maxLength={255} />
            <label htmlFor="c-message">Commentaire</label>
            <textarea id="c-message" name="message" rows={5} required maxLength={2000} />
            <button type="submit" disabled={loading} className="svc-btn svc-btn--primary">
                {loading ? "Envoi…" : "Publier le commentaire"}
            </button>
        </form>
    );
};

export default CommentForm;
