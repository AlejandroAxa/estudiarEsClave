import type { Metadata } from "next";
import { jsonLd, ldPreguntas, metaPagina } from "@/lib/seo";
import Link from "next/link";
import { Plus } from "lucide-react";
import { PREGUNTAS } from "@/textos/preguntas";
import { HeroEditorial } from "@/components/estilos/editorial";

export const metadata: Metadata = metaPagina({
  titulo: "Preguntas frecuentes sobre el simulador EXANI-II BUAP",
  descripcion: "Si las preguntas son las del examen real, qué incluye el plan gratis, qué plan te toca según tu carrera y cómo es el examen de admisión de la BUAP.",
  ruta: "/preguntas-frecuentes",
});

export default function Preguntas() {
  return (
    <div className="editorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS.map(([p, r]) => ({ p, r })))) }} />
      <HeroEditorial
        ceja="Resolución de dudas"
        titulo={
          <>
            Preguntas
            <br /> frecuentes.
          </>
        }
        sub={
          <>
            Lo que nos preguntan <u>antes de empezar</u>
          </>
        }
      />
      <section className="ed-papel">
        <div className="wrap ed-faq">
          {PREGUNTAS.map(([p, r], i) => (
            <details key={p}>
              <summary>
                <span>
                  {i + 1}. {p}
                </span>
                <Plus size={20} strokeWidth={1.5} aria-hidden />
              </summary>
              <div className="ed-faq-respuesta">{r}</div>
            </details>
          ))}
          <p className="ed-letra-chica">
            ¿No está tu pregunta? Revisa la <Link href="/guia">guía del examen</Link> o los <Link href="/planes">planes y precios</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
