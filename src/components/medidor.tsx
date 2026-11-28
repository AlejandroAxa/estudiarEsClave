"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Avisa al servidor de cada página vista (sin cookies). Va en el layout raíz. */
export function Medidor() {
  const ruta = usePathname();
  const primera = useRef(true);
  const ultima = useRef<string | null>(null);
  useEffect(() => {
    if (!ruta || ruta.startsWith("/admin")) return;
    // En desarrollo React corre el efecto dos veces; contamos una.
    const clave = ruta + window.location.search;
    if (ultima.current === clave) return;
    ultima.current = clave;
    const q = new URLSearchParams(window.location.search);
    const cuerpo = JSON.stringify({
      ruta,
      // De dónde vino solo cuenta en la primera página; después es navegación dentro del sitio.
      ref: primera.current ? document.referrer : "",
      fuente: q.get("utm_source"),
      medio: q.get("utm_medium"),
      campana: q.get("utm_campaign"),
      contenido: q.get("utm_content"),
    });
    primera.current = false;
    try {
      if (!navigator.sendBeacon?.("/api/visitas", cuerpo)) {
        void fetch("/api/visitas", { method: "POST", body: cuerpo, keepalive: true }).catch(() => {});
      }
    } catch {
      /* medir nunca debe romper la página */
    }
  }, [ruta]);
  return null;
}
