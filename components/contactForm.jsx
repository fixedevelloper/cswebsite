"use client";
import React, { useState } from "react";

const ContactForm = () => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(null);
    const [isError, setIsError] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccess(null);
        setIsError(false);

        const formData = new FormData(e.target);

        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            subject: formData.get("subject"),
            message: formData.get("message"),
            website: formData.get("website"), // honeypot : vide pour un humain
        };

        try {
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/contact`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json",
                    },
                    body: JSON.stringify(data),
                }
            );

            const result = await res.json();

            if (!res.ok) {
                if (res.status === 429) {
                    throw new Error("Trop de tentatives. Veuillez réessayer plus tard.");
                }
                throw new Error(result.message || "Erreur serveur");
            }


            setSuccess(result.message);
            e.target.reset();
        } catch (error) {
            console.error(error);
            setIsError(true);
            setSuccess(error.message === "Erreur serveur" || !error.message ? "Erreur lors de l’envoi du message" : error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <form
                onSubmit={handleSubmit}
                className="contact-page__form contact-form-validated"
                noValidate
            >
                <div className="row">
                    <div className="col-xl-6">
                        <div className="contact-page__input-box">
                            <input type="text" name="name" placeholder="Nom complet" aria-label="Nom complet" autoComplete="name" required />
                        </div>
                    </div>

                    <div className="col-xl-6">
                        <div className="contact-page__input-box">
                            <input type="email" name="email" placeholder="Adresse email" aria-label="Adresse email" autoComplete="email" required />
                        </div>
                    </div>

                    <div className="col-xl-6">
                        <div className="contact-page__input-box">
                            <input type="text" name="phone" placeholder="Téléphone" aria-label="Téléphone" autoComplete="tel" required />
                        </div>
                    </div>

                    <div className="col-xl-6">
                        <div className="contact-page__input-box">
                            <input type="text" name="subject" placeholder="Objet du message" aria-label="Objet du message" autoComplete="off" required />
                        </div>
                    </div>
                </div>
                <input type="text" name="website" style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden="true" />

                <div className="row">
                    <div className="col-xl-12">
                        <div className="contact-page__input-box text-message-box">
                            <textarea name="message" placeholder="Écrivez votre message" aria-label="Votre message" required />
                        </div>

                        <div className="contact-page__btn-box">
                            <button
                                type="submit"
                                className="thm-btn contact-page__btn"
                                disabled={loading}
                            >
                                {loading ? "Envoi en cours..." : "Envoyer le message"}
                                <span /><span /><span /><span /><span />
                            </button>
                        </div>
                    </div>
                </div>
            </form>

            {success && (
                <p className={`mt-3 text-center ${isError ? "text-danger" : "text-success"}`} role="status" aria-live="polite">
                    {success}
                </p>
            )}
        </>
    );
};

export default ContactForm;
