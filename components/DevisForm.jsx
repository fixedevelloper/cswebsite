"use client";
import React, { useState } from "react";
import { useSearchParams } from "next/navigation";

// slug de service (?service=...) -> option du select
const SERVICE_TYPES = {
    "creation-site-web": "Site web",
    "creation-site-ecommerce": "E-commerce",
    "developpement-applications-web-mobile": "Application mobile",
    "conception-graphique-ui-ux-design": "Design graphique / UI-UX",
    "marketing-digital-seo": "Marketing digital / SEO",
};

const DevisForm = () => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [isError, setIsError] = useState(false);
    const defaultType = SERVICE_TYPES[useSearchParams().get("service")] ?? "";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);
        setIsError(false);

        const formData = new FormData(e.target);

        // Honeypot anti-bot
        if (formData.get("website")) {
            setLoading(false);
            return;
        }

        const data = Object.fromEntries(formData.entries());

        try {
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/devis`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json",
                    },
                    body: JSON.stringify(data),
                }
            );

            if (!res.ok) {
                if (res.status === 429) {
                    throw new Error("Trop de tentatives. Réessayez plus tard.");
                }
                if (res.status === 422) {
                    // Les messages de validation de Laravel sont en anglais : on indique le champ en français
                    const result = await res.json().catch(() => ({}));
                    const fields = { name: "nom", email: "adresse e-mail", phone: "téléphone", project_type: "type de projet", budget: "budget", description: "description" };
                    const invalid = Object.keys(result.errors ?? {}).map(f => fields[f]).filter(Boolean);
                    throw new Error(invalid.length
                        ? `Veuillez vérifier : ${invalid.join(", ")}.`
                        : "Certains champs sont invalides.");
                }
                throw new Error("L’envoi a échoué. Veuillez réessayer ou nous contacter par téléphone.");
            }

            setMessage("Votre demande de devis a été envoyée. Nous vous répondons sous 24 h.");
            e.target.reset();
        } catch (error) {
            // Erreur réseau (API injoignable) : message compréhensible plutôt que "Failed to fetch"
            setIsError(true);
            setMessage(`${error instanceof TypeError ? "Impossible de joindre le serveur. Vérifiez votre connexion." : error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <form onSubmit={handleSubmit}   className="contact-page__form contact-form-validated">
                {/* Honeypot invisible */}
                <input
                    type="text"
                    name="website"
                    style={{ display: "none" }}
                    tabIndex="-1"
                    autoComplete="off"
                />

                <div className="row">
                    <div className="col-xl-12">
                        <div className="comment-form__input-box">
                            <input
                                type="text"
                                name="name"
                                placeholder="Votre nom"
                                aria-label="Votre nom"
                                autoComplete="name"
                                maxLength={255}
                                required
                            />
                        </div>
                    </div>

                    <div className="col-xl-12">
                        <div className="comment-form__input-box">
                            <input
                                type="email"
                                name="email"
                                placeholder="Adresse e-mail"
                                aria-label="Adresse e-mail"
                                autoComplete="email"
                                required
                            />
                        </div>
                    </div>

                    <div className="col-xl-12">
                        <div className="comment-form__input-box">
                            <input
                                type="text"
                                name="phone"
                                placeholder="Téléphone"
                                aria-label="Téléphone"
                                autoComplete="tel"
                                maxLength={20}
                                required
                            />
                        </div>
                    </div>
                </div>
                <div className="col-xl-12">
                    <div className="comment-form__input-box">
                <select name="project_type" aria-label="Type de projet" defaultValue={defaultType} required>
                    <option value="">Type de projet</option>
                    <option>Site web</option>
                    <option>E-commerce</option>
                    <option>Application mobile</option>
                    <option>Logiciel métier / SaaS</option>
                    <option>Design graphique / UI-UX</option>
                    <option>Marketing digital / SEO</option>
                    <option>Autre</option>
                </select>
                    </div>
                </div>
                <div className="col-xl-12">
                    <div className="comment-form__input-box">
                <select name="budget" aria-label="Budget estimatif">
                    <option value="">Budget estimatif</option>
                    <option>&lt; 500k FCFA</option>
                    <option>500k – 1M FCFA</option>
                    <option>1M – 5M FCFA</option>
                    <option>+5M FCFA</option>
                </select>
                    </div></div>
                <div className="col-xl-12">
                    <div className="comment-form__input-box">
                <textarea
                    name="description"
                    placeholder="Décrivez votre projet : objectifs, fonctionnalités, délais souhaités"
                    aria-label="Description du projet"
                    maxLength={5000}
                    required
                />
                    </div></div>
                <div className="contact-page__btn-box">
                <button type="submit" disabled={loading}   className="thm-btn contact-page__btn">
                    {loading ? "Envoi en cours..." : "Recevoir mon devis"}
                </button></div>
            </form>

            {message && (
                <p className={`mt-3 text-center ${isError ? "text-danger" : "text-success"}`} role="status" aria-live="polite">
                    {message}
                </p>
            )}
        </>
    );
};

export default DevisForm;
