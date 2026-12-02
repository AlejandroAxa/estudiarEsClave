"use client";

import { useState } from "react";
import type { Video } from "@/lib/videos";

/**
 * Short de YouTube con carga diferida: muestra la miniatura y solo inserta el
 * reproductor (youtube-nocookie) cuando el alumno toca «Ver». Así la página no
 * descarga el reproductor completo de YouTube al abrirse.
 */
export function VideoCorto({ video }: { video: Video }) {
  const [activo, setActivo] = useState(false);

  return (
    <figure className="video-corto">
      <div className="video-corto-marco">
        {activo ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.titulo}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setActivo(true)} aria-label={`Ver el video: ${video.titulo}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- miniatura externa de YouTube */}
            <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
            <span className="video-corto-play" aria-hidden>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption>{video.titulo}</figcaption>
    </figure>
  );
}
