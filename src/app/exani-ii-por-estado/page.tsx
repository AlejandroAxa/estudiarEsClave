import type { Metadata } from "next";
import Link from "next/link";
import { ESTADOS, OTRO_EXAMEN, siglasDe } from "@/lib/estados";
import { jsonLd, ldLista, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";

export const metadata: Metadata = metaPagina({
  titulo: "Universidades que piden el EXANI-II, por estado",
  descripcion: `Las universidades públicas de ${ESTADOS.length} estados que piden el EXANI-II del CENEVAL para entrar a licenciatura, cuáles usan otro examen y cómo practicar gratis.`,
  ruta: "/exani-ii-por-estado",
});

const PREGUNTAS = [
  {
    p: "¿Qué universidades piden el EXANI-II?",
    r: `Muchas universidades públicas estatales. En esta página están las de ${ESTADOS.length} estados, entre ellas la UANL, la UAEMéx, la UV, la UADY, la BUAP y la UACH.`,
  },
  {
    p: "¿El EXANI-II es igual en todas las universidades?",
    r: "Las áreas que presentan todos son las mismas: Comprensión lectora, Redacción indirecta, Pensamiento matemático e Inglés, que es diagnóstico. Cambian los dos módulos específicos, que cada universidad elige según la carrera, y algunas universidades, como la BUAP, tienen una versión propia.",
  },
  {
    p: "¿Qué universidades no usan el EXANI-II?",
    r: `${OTRO_EXAMEN.map((o) => `La ${o.siglas} (${o.estado}) usa ${o.examen}`).join(". ")}. La UNAM, el IPN y la UAM también tienen examen propio.`,
  },
];

export default function ExaniPorEstado() {
  return (
    <div className="wrap band pila angosto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["EXANI-II por estado", "/exani-ii-por-estado"]])) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(ldLista("Universidades que piden el EXANI-II, por estado", ESTADOS.map((e) => [`EXANI-II en ${e.nombre}`, `/exani-ii-por-estado/${e.slug}`]))),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS)) }} />
      <h1 style={{ fontSize: "clamp(32px,5vw,56px)" }}>Universidades que piden el EXANI-II, por estado</h1>
      <p className="lead">
        El EXANI-II del CENEVAL es el examen de admisión de muchas universidades públicas de México. Busca tu estado para ver cuál lo pide y qué
        conviene saber de su proceso.
      </p>

      <section className="pila" aria-labelledby="estados">
        <h2 id="estados">Estados y universidades</h2>
        <ul className="lista">
          {ESTADOS.map((e) => (
            <li key={e.slug}>
              <Link href={`/exani-ii-por-estado/${e.slug}`}>{e.nombre}</Link>: {siglasDe(e)}
            </li>
          ))}
        </ul>
      </section>

      <section className="pila" aria-labelledby="otro">
        <h2 id="otro">Universidades que usan otro examen</h2>
        <p>Antes de estudiar, confirma qué examen te toca. Estas universidades no piden el EXANI-II:</p>
        <ul className="lista">
          {OTRO_EXAMEN.map((o) => (
            <li key={o.siglas}>
              {o.siglas} ({o.estado}): <a href={o.fuente}>{o.examen}</a>.
            </li>
          ))}
          <li>UNAM, IPN y UAM (Ciudad de México): cada una tiene su propio examen.</li>
        </ul>
      </section>

      <section className="pila" aria-labelledby="preguntas">
        <h2 id="preguntas">Preguntas frecuentes</h2>
        {PREGUNTAS.map((q) => (
          <div key={q.p}>
            <h3>{q.p}</h3>
            <p>{q.r}</p>
          </div>
        ))}
      </section>

      <p className="small">
        Revisado en diciembre de 2026 con las convocatorias 2026 de cada universidad o, cuando no estaban a la mano, con los resúmenes de Mextudia.
        Cada página de estado enlaza su fuente. Una universidad puede cambiar de examen de un año a otro, así que confírmalo en su convocatoria.
        Estudiar es Clave no tiene relación con el CENEVAL ni con estas universidades.
      </p>
      <div className="fila">
        <Link className="btn" href="/mini">
          Hacer el mini diagnóstico gratis
        </Link>
        <Link className="btn sec" href="/areas">
          Ver el temario del EXANI-II
        </Link>
      </div>
    </div>
  );
}
