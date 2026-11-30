"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * En celular la portada es larga: una vez que pasas el titular aparece abajo
 * el botón del mini diagnóstico, y se esconde al llegar al cierre (que ya lo trae).
 */
export function BotonFlotanteMini() {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("portada-hero");
    const cierre = document.querySelector(".joa-cierre");
    if (!hero || !cierre) return;
    let pasoHero = false;
    let enCierre = false;
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.target === hero) pasoHero = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === cierre) enCierre = e.isIntersecting;
      }
      setVer(pasoHero && !enCierre);
    });
    io.observe(hero);
    io.observe(cierre);
    return () => io.disconnect();
  }, []);
  return (
    <div className="boton-flotante-mini" data-visible={ver} aria-hidden={!ver}>
      <Link href="/mini" className="btn" tabIndex={ver ? 0 : -1}>
        Hacer mi mini diagnóstico
      </Link>
      <span className="xs" style={{ whiteSpace: "nowrap" }}>Gratis · 20 min</span>
    </div>
  );
}
