"use client";
import Image from "next/image";
import { useState } from "react";

// Affiche une image locale ; YouTube n'est contacté qu'au clic (rapidité et vie privée)
export default function VideoFacade({ videoId, title, poster, posterAlt, priority = false }) {
    const [playing, setPlaying] = useState(false);

    if (playing) {
        return (
            <div className="svc-video">
                <iframe
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                    title={title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                />
            </div>
        );
    }

    return (
        <button type="button" className="svc-video" onClick={() => setPlaying(true)} aria-label={`Lire la vidéo : ${title}`}>
            <Image src={poster} alt={posterAlt} width={1280} height={720} priority={priority} sizes="(max-width: 992px) 100vw, 50vw" />
            <span className="svc-video__play" aria-hidden="true" />
        </button>
    );
}
