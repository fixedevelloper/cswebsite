"use client";
import { useEffect, useRef, useState } from "react";
import { STATS } from "@/utility/site";

// Valeur finale rendue côté serveur (SEO, sans JS) ; l'animation repart de 0 à l'entrée dans l'écran
function Stat({ value, suffix, label }) {
    const ref = useRef(null);
    const [n, setN] = useState(value);

    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let raf;
        const io = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            io.disconnect();
            const start = performance.now();
            const tick = (t) => {
                const p = Math.min((t - start) / 1500, 1);
                setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
                if (p < 1) raf = requestAnimationFrame(tick);
            };
            setN(0);
            raf = requestAnimationFrame(tick);
        }, { threshold: 0.5 });
        io.observe(el);
        return () => { io.disconnect(); cancelAnimationFrame(raf); };
    }, [value]);

    return (
        <li ref={ref}>
            <strong>{n}{suffix}</strong>
            <span>{label}</span>
        </li>
    );
}

export default function StatsBand() {
    return (
        <section className="svc-stats" aria-label="Chiffres clés">
            <div className="container">
                <ul className="svc-stats__list list-unstyled">
                    {STATS.map((s) => (
                        <Stat key={s.label} {...s} />
                    ))}
                </ul>
            </div>
        </section>
    );
}
