"use client";
import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BUDGETS, DEADLINES, DEVIS_SERVICES, serviceBySlug, serviceByType } from "@/utility/devisData";

const STEPS = ["Service", "Votre projet", "Vos coordonnées"];
const EMPTY_CONTACT = { name: "", email: "", phone: "", company: "", description: "", website: "" };

// Champs du backend -> libellé affiché en cas d'erreur 422
const FIELD_LABELS = { name: "nom", email: "adresse e-mail", phone: "téléphone", company: "entreprise", project_type: "type de projet", budget: "budget", deadline: "délai", description: "message" };

const DevisForm = () => {
    const params = useSearchParams();
    const presetSlug = params.get("service");
    const preset = serviceBySlug(presetSlug);

    const [step, setStep] = useState(preset ? 1 : 0);
    const [type, setType] = useState(preset?.type ?? "");
    const [answers, setAnswers] = useState({});
    const [budget, setBudget] = useState("");
    const [deadline, setDeadline] = useState("");
    const [contact, setContact] = useState(EMPTY_CONTACT);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [sent, setSent] = useState(false);
    const headingRef = useRef(null);
    const firstRender = useRef(true);

    const service = serviceByType(type);

    // Le focus suit l'étape (lecteurs d'écran et clavier), sauf au premier affichage
    useEffect(() => {
        if (firstRender.current) { firstRender.current = false; return; }
        headingRef.current?.focus();
    }, [step, sent]);

    const chooseService = (s) => {
        if (s.type !== type) setAnswers({});
        setType(s.type);
        setError(null);
        setStep(1);
    };

    const setChoice = (key, value) => setAnswers((a) => ({ ...a, [key]: a[key] === value ? "" : value }));
    const toggleMulti = (key, value) => setAnswers((a) => {
        const cur = a[key] ?? [];
        return { ...a, [key]: cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value] };
    });
    const isVisible = (q) => !q.showIf || answers[q.showIf.key] === q.showIf.value;
    const onContact = (e) => setContact((c) => ({ ...c, [e.target.name]: e.target.value }));

    const goNext = () => { setError(null); setStep((s) => Math.min(s + 1, 2)); };
    const goBack = () => { setError(null); setStep((s) => Math.max(s - 1, 0)); };

    const reset = () => {
        setStep(0); setType(""); setAnswers({}); setBudget(""); setDeadline(""); setContact(EMPTY_CONTACT); setError(null); setSent(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (step < 2) { if (type) goNext(); return; }

        // Honeypot anti-bot
        if (contact.website) return;

        if (service?.type === "Autre" && !contact.description.trim()) {
            setError("Décrivez brièvement votre besoin pour que nous puissions vous répondre.");
            return;
        }

        // Seules les réponses visibles et renseignées sont envoyées
        const details = {};
        for (const q of service?.questions ?? []) {
            const v = answers[q.key];
            if (!isVisible(q) || !v || (Array.isArray(v) && !v.length)) continue;
            details[q.key] = v;
        }

        const body = {
            name: contact.name,
            email: contact.email,
            phone: contact.phone,
            company: contact.company || undefined,
            project_type: type,
            budget: budget || undefined,
            deadline: deadline || undefined,
            description: contact.description || undefined,
            details: Object.keys(details).length ? details : undefined,
            source: preset?.slug ? `/services/${preset.slug}` : undefined,
        };

        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/devis`, {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify(body),
            });

            if (!res.ok) {
                if (res.status === 429) throw new Error("Trop de tentatives. Réessayez plus tard.");
                if (res.status === 422) {
                    // Les messages de validation de Laravel sont en anglais : on indique le champ en français
                    const result = await res.json().catch(() => ({}));
                    const invalid = [...new Set(Object.keys(result.errors ?? {}).map((f) => FIELD_LABELS[f.split(".")[0]] ?? (f.startsWith("details") ? "réponses du projet" : null)).filter(Boolean))];
                    throw new Error(invalid.length ? `Veuillez vérifier : ${invalid.join(", ")}.` : "Certains champs sont invalides.");
                }
                throw new Error("L’envoi a échoué. Veuillez réessayer ou nous contacter par téléphone.");
            }
            setSent(true);
        } catch (err) {
            // Erreur réseau (API injoignable) : message compréhensible plutôt que "Failed to fetch"
            setError(err instanceof TypeError ? "Impossible de joindre le serveur. Vérifiez votre connexion." : err.message);
        } finally {
            setLoading(false);
        }
    };

    if (sent) {
        return (
            <div className="dv-done" role="status">
                <h3 ref={headingRef} tabIndex={-1}>Demande envoyée, merci !</h3>
                <p className="svc-text">Nous avons bien reçu votre demande de devis pour « {type} ». Nous vous répondons sous 24 h.</p>
                <button type="button" className="svc-btn svc-btn--ghost" onClick={reset}>Faire une autre demande</button>
            </div>
        );
    }

    return (
        <form className="dv" onSubmit={handleSubmit} noValidate={step < 2}>
            <ol className="dv-progress" aria-label="Progression">
                {STEPS.map((label, i) => (
                    <li key={label} className={i < step ? "is-done" : i === step ? "is-current" : ""} aria-current={i === step ? "step" : undefined}>
                        {label}
                    </li>
                ))}
            </ol>

            {/* Honeypot invisible */}
            <div className="dv-hp" aria-hidden="true">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" value={contact.website} onChange={onContact} />
            </div>

            {step === 0 && (
                <div className="dv-step">
                    <h3 className="dv-step__title" ref={headingRef} tabIndex={-1}>Quel service vous intéresse ?</h3>
                    <p className="dv-step__hint">Choisissez celui qui s'en rapproche le plus.</p>
                    <div className="dv-services">
                        {DEVIS_SERVICES.map((s) => (
                            <button type="button" key={s.type} className="dv-service" aria-pressed={type === s.type} onClick={() => chooseService(s)}>
                                <i className={`fas ${s.icon}`} aria-hidden="true" />
                                <strong>{s.type}</strong>
                                <span>{s.text}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {step === 1 && service && (
                <div className="dv-step">
                    <h3 className="dv-step__title" ref={headingRef} tabIndex={-1}>Votre projet : {service.type}</h3>
                    <p className="dv-step__hint">
                        {service.questions.length ? "Quelques questions rapides, toutes facultatives : répondez à ce que vous savez déjà." : "Dites-nous en plus à l'étape suivante."}
                    </p>

                    {service.questions.filter(isVisible).map((q) => (
                        q.type === "url" ? (
                            <div className="dv-field" key={q.key}>
                                <label className="dv-label" htmlFor={`dv-${q.key}`}>{q.label}</label>
                                <input id={`dv-${q.key}`} type="url" inputMode="url" maxLength={255} placeholder={q.placeholder} value={answers[q.key] ?? ""} onChange={(e) => setAnswers((a) => ({ ...a, [q.key]: e.target.value }))} />
                            </div>
                        ) : (
                            <fieldset className="dv-field" key={q.key}>
                                <legend>{q.label}</legend>
                                <div className="dv-opts">
                                    {q.options.map((o) => (
                                        <label className="dv-opt" key={o}>
                                            {q.type === "multi" ? (
                                                <input type="checkbox" checked={(answers[q.key] ?? []).includes(o)} onChange={() => toggleMulti(q.key, o)} />
                                            ) : (
                                                // clic sur le choix déjà actif = le désélectionner
                                                <input type="radio" name={q.key} checked={answers[q.key] === o} onChange={() => {}} onClick={() => setChoice(q.key, o)} />
                                            )}
                                            <span>{o}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>
                        )
                    ))}

                    <fieldset className="dv-field">
                        <legend>Budget estimatif</legend>
                        <div className="dv-opts">
                            {BUDGETS.map((o) => (
                                <label className="dv-opt" key={o}>
                                    <input type="radio" name="budget" checked={budget === o} onChange={() => {}} onClick={() => setBudget(budget === o ? "" : o)} />
                                    <span>{o}</span>
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <fieldset className="dv-field">
                        <legend>Délai souhaité</legend>
                        <div className="dv-opts">
                            {DEADLINES.map((o) => (
                                <label className="dv-opt" key={o}>
                                    <input type="radio" name="deadline" checked={deadline === o} onChange={() => {}} onClick={() => setDeadline(deadline === o ? "" : o)} />
                                    <span>{o}</span>
                                </label>
                            ))}
                        </div>
                    </fieldset>
                </div>
            )}

            {step === 2 && (
                <div className="dv-step">
                    <h3 className="dv-step__title" ref={headingRef} tabIndex={-1}>Vos coordonnées</h3>
                    <p className="dv-step__hint">Pour vous envoyer votre devis sous 24 h.</p>

                    <p className="dv-recap">
                        <strong>{type}</strong>
                        {budget && <> · Budget : {budget}</>}
                        {deadline && <> · Délai : {deadline}</>}
                    </p>

                    <div className="dv-grid">
                        <div className="dv-field">
                            <label className="dv-label" htmlFor="dv-name">Nom</label>
                            <input id="dv-name" type="text" name="name" autoComplete="name" maxLength={255} value={contact.name} onChange={onContact} required />
                        </div>
                        <div className="dv-field">
                            <label className="dv-label" htmlFor="dv-company">Entreprise (facultatif)</label>
                            <input id="dv-company" type="text" name="company" autoComplete="organization" maxLength={255} value={contact.company} onChange={onContact} />
                        </div>
                        <div className="dv-field">
                            <label className="dv-label" htmlFor="dv-email">Adresse e-mail</label>
                            <input id="dv-email" type="email" name="email" autoComplete="email" maxLength={255} value={contact.email} onChange={onContact} required />
                        </div>
                        <div className="dv-field">
                            <label className="dv-label" htmlFor="dv-phone">Téléphone</label>
                            <input id="dv-phone" type="tel" name="phone" autoComplete="tel" maxLength={20} value={contact.phone} onChange={onContact} required />
                        </div>
                    </div>

                    <div className="dv-field">
                        <label className="dv-label" htmlFor="dv-description">
                            {service?.type === "Autre" ? "Décrivez votre besoin" : "Précisions (facultatif)"}
                        </label>
                        <textarea id="dv-description" name="description" maxLength={5000} value={contact.description} onChange={onContact} required={service?.type === "Autre"} placeholder="Objectifs, contraintes, exemples…" />
                    </div>
                </div>
            )}

            {error && <p className="svc-form-msg svc-form-msg--error" role="alert">{error}</p>}

            {step > 0 && (
                <div className="dv-actions">
                    <button type="button" className="svc-btn svc-btn--ghost" onClick={goBack} disabled={loading}>← Retour</button>
                    {step === 1 && <button type="button" className="svc-btn svc-btn--primary" onClick={goNext}>Continuer →</button>}
                    {step === 2 && <button type="submit" className="svc-btn svc-btn--accent" disabled={loading}>{loading ? "Envoi en cours..." : "Recevoir mon devis"}</button>}
                </div>
            )}
        </form>
    );
};

export default DevisForm;
