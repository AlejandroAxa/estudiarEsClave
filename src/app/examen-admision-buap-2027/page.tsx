import type { Metadata } from "next";
import Link from "next/link";
import { AREAS, COMUNES_BUAP, ESTRUCTURAS_BUAP, FUENTE_BUAP } from "@/lib/areas-exani";
import { ciclo } from "@/lib/consultas";
import { formatoFecha } from "@/lib/fechas";
import { SEDES } from "@/lib/sedes";
import { jsonLd, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";

/**
 * La página para «examen de la BUAP» con el año: cuándo es, qué examen aplica,
 * cuántas preguntas tiene y el temario. Las fechas de 2027 no existen hasta la
 * convocatoria: se muestra el calendario 2026 como referencia, marcado así, y
 * la fecha 2027 en cuanto se capture en el panel (ciclo de admisión).
 */
export const metadata: Metadata = metaPagina({
  titulo: "Examen de admisión BUAP 2027: cuándo es y qué examen aplica",
  descripcion: "Cuándo es el examen de admisión BUAP 2027, qué examen aplica (EXANI-II), cuántas preguntas tiene, el temario por área y el calendario del ciclo pasado.",
  ruta: "/examen-admision-buap-2027",
});
export const revalidate = 3600;

const FUENTE_2026 = "https://www.ejecentral.com.mx/nuestro-eje/convocatoria-buap-2026-nivel-superior-fechas-de-registro-exani-ii-y-publicacion-de-resultados";

/** Calendario de licenciatura 2026 según la nota de Eje Central sobre la convocatoria (25 de febrero de 2026). */
const CALENDARIO_2026: [string, string][] = [
  ["Publicación de la convocatoria", "23 de febrero"],
  ["Registro de carreras con requisitos adicionales", "2 al 7 de marzo"],
  ["Cuestionario de contexto", "3 de marzo al 16 de abril"],
  ["Registro general en autoservicio.buap.mx", "21 al 28 de abril"],
  ["Pago del examen EXANI-II", "21 al 29 de abril"],
  ["Validación de documentos", "22 de abril al 4 de mayo"],
  ["Impresión del pase al examen", "25 al 27 de mayo"],
  ["Evaluación práctica (carreras que la piden)", "6 de junio"],
  ["EXANI-II en línea, «Desde Casa»", "20 al 27 de junio"],
  ["Publicación de resultados", "18 de julio"],
];

const TOTAL_COMUNES = COMUNES_BUAP.reduce((s, [, , n]) => s + n, 0);
const nombreArea = (slug: string) => AREAS.find((a) => a.slug === slug)?.nombre ?? slug;

const PREGUNTAS = [
  {
    p: "¿Cuándo es el examen de admisión de la BUAP 2027?",
    r: "La BUAP da la fecha en su convocatoria, que en 2026 salió el 23 de febrero. Ese año el EXANI-II fue en línea del 20 al 27 de junio y los resultados salieron el 18 de julio. Para 2027 espera un calendario parecido, pero confírmalo en la convocatoria.",
  },
  {
    p: "¿Qué examen aplica la BUAP?",
    r: "Para licenciatura, la BUAP aplica el EXANI-II del CENEVAL en su versión para la BUAP: áreas comunes para todos más dos módulos según el área de conocimiento de tu carrera. Medicina tiene una evaluación propia en dos etapas.",
  },
  {
    p: "¿Cuántas preguntas tiene el examen de la BUAP?",
    r: `Son 190 preguntas de opción múltiple: ${TOTAL_COMUNES} de las cinco áreas comunes (Inglés es diagnóstico y no suma) y 48 de los dos módulos de tu área. Si vas por Medicina son 210.`,
  },
  {
    p: "¿Dónde veo el temario del examen BUAP?",
    r: "En la página de cada área del EXANI-II tienes el temario por subárea, la bibliografía que recomienda el CENEVAL y una pregunta resuelta.",
  },
  {
    p: "¿El examen de la BUAP es en línea o presencial?",
    r: "En 2026 el EXANI-II se presentó en línea, desde casa, con computadora, cámara, micrófono e internet estable. La modalidad de 2027 la dirá la convocatoria.",
  },
];

export default async function ExamenBuap2027() {
  const c = await ciclo().catch(() => null);
  return (
    <div className="wrap band pila angosto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Examen de admisión BUAP 2027", "/examen-admision-buap-2027"]])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS)) }} />
      <h1 style={{ fontSize: "clamp(32px,5vw,56px)" }}>Examen de admisión BUAP 2027</h1>
      <p className="lead">
        Para entrar a licenciatura en la BUAP presentas el EXANI-II del CENEVAL: 190 preguntas (210 si vas por Medicina) en hasta 5 horas. La
        fecha de 2027 sale en la convocatoria; mientras tanto, el calendario de 2026 te da una buena idea de los tiempos.
      </p>

      <section className="pila" aria-labelledby="cuando">
        <h2 id="cuando">¿Cuándo es el examen de la BUAP 2027?</h2>
        {c?.fechaExamen ? (
          <p>
            La fecha que tenemos para 2027 es el <strong>{formatoFecha(c.fechaExamen)}</strong>. Confírmala siempre en la convocatoria oficial.
          </p>
        ) : (
          <p>
            Todavía no hay fecha oficial: la BUAP la publica en su convocatoria, que en 2026 salió el 23 de febrero. Mientras tanto, este fue el
            calendario de licenciatura de 2026. Sirve para darte una idea de los tiempos, pero las de 2027 pueden cambiar.
          </p>
        )}
        <table className="tabla">
          <caption className="small" style={{ textAlign: "left" }}>
            Calendario de admisión a licenciatura BUAP 2026 (referencia)
          </caption>
          <thead>
            <tr>
              <th scope="col">Etapa</th>
              <th scope="col">Fecha en 2026</th>
            </tr>
          </thead>
          <tbody>
            {CALENDARIO_2026.map(([etapa, fecha]) => (
              <tr key={etapa}>
                <td>{etapa}</td>
                <td>{fecha}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="small">
          Fuente: <a href={FUENTE_2026}>nota de Eje Central sobre la convocatoria BUAP 2026</a> (25 de febrero de 2026). Qué hacer en cada etapa:{" "}
          <Link href="/convocatoria-buap-2027">pasos de la convocatoria</Link>.
        </p>
      </section>

      <section className="pila" aria-labelledby="que-examen">
        <h2 id="que-examen">¿Qué examen aplica la BUAP?</h2>
        <p>
          Para licenciatura, la BUAP aplica el <Link href="/guia">EXANI-II del CENEVAL</Link> en su versión para la BUAP. Todos presentan las mismas
          áreas comunes y, además, dos módulos que dependen del área de conocimiento de tu carrera. <Link href="/carreras/medicina">Medicina</Link>{" "}
          tiene una evaluación propia en dos etapas.
        </p>
      </section>

      <section className="pila" aria-labelledby="cuantas">
        <h2 id="cuantas">¿Cuántas preguntas tiene el examen de la BUAP?</h2>
        <p>
          Son 190 preguntas de opción múltiple, o 210 si vas por Medicina. Tienes hasta 5 horas, cada pregunta tiene 3 opciones y equivocarte no te resta puntos. Así se reparten:
        </p>
        <table className="tabla">
          <thead>
            <tr>
              <th scope="col">Parte</th>
              <th scope="col">Preguntas</th>
            </tr>
          </thead>
          <tbody>
            {COMUNES_BUAP.map(([slug, nombre, n]) => (
              <tr key={slug}>
                <td>
                  <Link href={`/areas/${slug}`}>{nombre}</Link>
                </td>
                <td>{n}</td>
              </tr>
            ))}
            <tr>
              <td>Módulo general de tu área (Ciencias sociales o Ciencias experimentales)</td>
              <td>24</td>
            </tr>
            <tr>
              <td>Módulo de tu área de conocimiento</td>
              <td>24</td>
            </tr>
            <tr>
              <td>
                <strong>Total</strong>
              </td>
              <td>
                <strong>190</strong>
              </td>
            </tr>
          </tbody>
        </table>
        <p className="small">
          Fuente: <a href={FUENTE_BUAP}>estructura del EXANI-II para la BUAP, CENEVAL</a>.
        </p>
      </section>

      <section className="pila" aria-labelledby="temario">
        <h2 id="temario">Temario del examen BUAP por área</h2>
        <p>Los dos módulos que presentas dependen del área de tu carrera:</p>
        <ul className="lista">
          {ESTRUCTURAS_BUAP.map((e) => (
            <li key={e.area}>
              <strong>{e.area}:</strong> <Link href={`/areas/${e.general}`}>{nombreArea(e.general)}</Link> y{" "}
              <Link href={`/areas/${e.modulo}`}>{nombreArea(e.modulo)}</Link>.
            </li>
          ))}
          <li>
            <strong>Medicina:</strong> <Link href="/areas/premedicina">Premedicina</Link> y{" "}
            <Link href="/areas/razonamiento-clinico-avanzado">Razonamiento clínico avanzado</Link>, y después las áreas comunes.
          </li>
        </ul>
        <p>
          El temario completo de cada módulo, con bibliografía y una pregunta resuelta, está en <Link href="/areas">Temario del EXANI-II</Link>. Si no
          sabes en qué área cae tu carrera, búscala en <Link href="/carreras#todas">todas las carreras</Link>. Si vas a estudiar fuera de Puebla
          capital, mira las <Link href="/carreras/sedes">carreras de las {SEDES.length} sedes regionales</Link>.
        </p>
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
        Antes del examen hay un examen de práctica oficial para revisar tu equipo: mira <Link href="/simulador-examen-buap">el simulador del examen BUAP</Link>. ¿Todavía vas en la prepa? Mira <Link href="/examen-buap-2027-preparatoria">cómo prepararte desde la preparatoria</Link>. Estudiar es Clave no
        tiene relación con el CENEVAL ni con la BUAP, y ante cualquier diferencia vale la convocatoria de tu año.
      </p>
      <div className="fila">
        <Link className="btn" href="/mini">
          Hacer el mini diagnóstico gratis
        </Link>
        <Link className="btn sec" href="/guia-interactiva-exani-ii">
          Practicar con la guía interactiva
        </Link>
      </div>
    </div>
  );
}
