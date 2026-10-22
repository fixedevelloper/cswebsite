"use client";

export default function CookieSettingsButton({ className = "", children = "Gérer mes préférences de cookies" }) {
    return (
        <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("open-cookie-consent"))}>
            {children}
        </button>
    );
}
