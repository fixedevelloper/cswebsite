"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { legalData } from "@/utility/legalData";
import { DEVIS_SERVICES, serviceParam } from "@/utility/devisData";
import "./sidebar.css";

const Sidebar = ({ toggle, setToggle }) => {
  const closeRef = useRef(null);

  const close = () => setToggle(false);

  // Échap pour fermer, page figée derrière le panneau, focus sur le bouton de fermeture
  useEffect(() => {
    if (!toggle) return;
    const onKey = (e) => e.key === "Escape" && setToggle(false);
    document.addEventListener("keydown", onKey);
    document.body.classList.add("csb-lock");
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("csb-lock");
    };
  }, [toggle, setToggle]);

  return (
      <div
          className={`csb ${toggle ? "is-open" : ""}`}
          aria-hidden={!toggle}
          inert={!toggle}
      >
        <div className="csb__overlay" onClick={close} />

        <aside
            className="csb__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="csb-title"
        >
          <div className="csb__head">
            <Link href="/" className="csb__logo" onClick={close}>
              <Image
                  src="/assets/images/resources/logo-black.png"
                  alt="Creativ Solutions"
                  width={190}
                  height={43}
                  priority
              />
            </Link>
            <button
                ref={closeRef}
                type="button"
                className="csb__close"
                onClick={close}
                aria-label="Fermer le panneau"
            >
              ✕
            </button>
          </div>

          <div className="csb__body">
            <section className="csb__about">
              <h2 className="csb__title" id="csb-title">À propos de nous</h2>
              <p>
                Creativ Solutions est une agence digitale spécialisée dans
                la création de sites web, d’applications et le marketing
                digital pour accompagner les entreprises.
              </p>
              <ul className="csb__contact">
                <li>
                  <a href={`tel:${legalData.phone.replace(/\s/g, "")}`}>
                    <i className="fas fa-phone-alt" aria-hidden="true" />
                    {legalData.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${legalData.email}`}>
                    <i className="fas fa-envelope" aria-hidden="true" />
                    {legalData.email}
                  </a>
                </li>
              </ul>
            </section>

            <section className="csb__quote" aria-labelledby="csb-quote">
              <h2 className="csb__title" id="csb-quote">Demander un devis gratuit</h2>
              <p className="csb__hint">Choisissez votre service : quelques questions rapides, réponse sous 24 h.</p>
              <ul className="csb__services">
                {DEVIS_SERVICES.map((s) => (
                    <li key={s.type}>
                      <Link href={`/demandez-devis?service=${serviceParam(s)}`} className="csb__service" onClick={close}>
                        <i className={`fas ${s.icon}`} aria-hidden="true" />
                        <span>{s.type}</span>
                        <em aria-hidden="true">→</em>
                      </Link>
                    </li>
                ))}
              </ul>
            </section>

            <Link href="/demandez-devis" className="csb__more" onClick={close}>
              Vous ne savez pas lequel choisir ? Voir le formulaire complet →
            </Link>
          </div>
        </aside>
      </div>
  );
};

export default Sidebar;
