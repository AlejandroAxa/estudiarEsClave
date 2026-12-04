import type { Metadata } from "next";
import { jsonLd, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";
import Link from "next/link";
import { Enunciado, Explicacion, Formula } from "@/components/formula";
import { muestrasPublicas } from "@/lib/consultas";
import { COMUNES_BUAP, FUENTE_BUAP, areaPorSlug } from "@/lib/areas-exani";
import { PreguntaInteractiva } from "@/components/pregunta-interactiva";

export const metadata: Metadata = metaPagina({
  titulo: "Examen de admisión Medicina BUAP: EXANI-II y preguntas resueltas",
  descripcion: "Qué trae el examen de admisión a Medicina en la BUAP (EXANI-II y EIPM), tres preguntas originales resueltas y explicadas, y un diagnóstico gratis por subáreas.",
  ruta: "/carreras/medicina",
});
export const revalidate = 3600;

const PREMEDICINA = areaPorSlug("premedicina");
const CLINICO = areaPorSlug("razonamiento-clinico-avanzado");
const TOTAL_COMUNES = COMUNES_BUAP.reduce((s, [, , n]) => s + n, 0);
const TOTAL = (PREMEDICINA?.reactivos ?? 0) + (CLINICO?.reactivos ?? 0) + TOTAL_COMUNES;

const PREGUNTAS = [
  {
    p: "¿Cuántas preguntas tiene el examen de Medicina en la BUAP?",
    r: `Son ${TOTAL}: ${PREMEDICINA?.reactivos} de Premedicina y ${CLINICO?.reactivos} de Razonamiento clínico avanzado en la primera etapa, y ${TOTAL_COMUNES} de las cinco áreas comunes que presentan todos los aspirantes. Inglés es diagnóstico y no suma.`,
  },
  {
    p: "¿Qué es la EIPM?",
    r: "Es la Evaluación de Ingreso al Programa de Medicina de la BUAP, que el CENEVAL aplica junto con el EXANI-II. Su parte propia es el módulo de Razonamiento clínico avanzado: cálculos de dosis, física aplicada al cuerpo, bases de la conducta y juicio ante casos con pacientes.",
  },
  {
    p: "¿Qué estudio primero para Medicina BUAP?",
    r: "Premedicina, y dentro de ella Anatomía y fisiología, que vale 18 de sus 48 preguntas. Luego Razonamiento clínico avanzado: proporciones, potencias y logaritmos con ejemplos de dosis y vida media.",
  },
  {
    p: "¿Cuál es el puntaje mínimo para Medicina en la BUAP?",
    r: "No hay un mínimo fijo. La BUAP admite según el cupo y los puntajes de los aspirantes de ese año, y Medicina es de las carreras con más demanda, así que el corte cambia cada ciclo. Lo que sí controlas es subir en los módulos que más pesan.",
  },
  {
    p: "¿Equivocarme resta puntos?",
    r: "No. Cada pregunta tiene tres opciones y una sola correcta, y una respuesta incorrecta no te quita puntos, así que conviene contestar todas.",
  },
];

export default async function Medicina() {
  const muestras = await muestrasPublicas("medicina", 3).catch(() => []);
  return (
    <div className="wrap band pila angosto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Áreas generales", "/carreras"], ["Ciencias Naturales y de Salud", "/carreras/ciencias-naturales-y-de-salud"], ["Medicina", "/carreras/medicina"]])) }}
      />
      <nav className="migas migas-claras" aria-label="Ruta">
        <Link href="/carreras">Áreas generales</Link> <span aria-hidden>/</span>{" "}
        <Link href="/carreras/ciencias-naturales-y-de-salud">Ciencias Naturales y de Salud</Link> <span aria-hidden>/</span> <span>Medicina</span>
      </nav>
      <h1 style={{ fontSize: "clamp(32px,5vw,56px)" }}>
        <span className="h1-linea">Examen de admisión BUAP para </span>
        Medicina
      </h1>
      <p className="lead">
        En la BUAP, Medicina tiene su propia evaluación en dos etapas: primero{" "}
        <Link href="/areas/premedicina">Premedicina</Link> (48 reactivos) y{" "}
        <Link href="/areas/razonamiento-clinico-avanzado">Razonamiento clínico avanzado</Link> (20); después las áreas que presentan todos,
        incluida <Link href="/areas/habilidades-blandas">Habilidades blandas</Link>. En total son 210.
      </p>
      <section className="pila" aria-labelledby="estructura">
        <h2 id="estructura">Cómo se reparten las {TOTAL} preguntas</h2>
        <table className="tabla">
          <thead>
            <tr>
              <th scope="col">Módulo</th>
              <th scope="col">Preguntas</th>
            </tr>
          </thead>
          <tbody>
            {PREMEDICINA?.subareas.map((s) => (
              <tr key={s.nombre}>
                <td>
                  <Link href="/areas/premedicina">Premedicina</Link>: {s.nombre}
                </td>
                <td>{s.reactivos}</td>
              </tr>
            ))}
            {CLINICO?.subareas.map((s) => (
              <tr key={s.nombre}>
                <td>
                  <Link href="/areas/razonamiento-clinico-avanzado">Razonamiento clínico</Link>: {s.nombre}
                </td>
                <td>{s.reactivos}</td>
              </tr>
            ))}
            {COMUNES_BUAP.map(([slug, nombre, n]) => (
              <tr key={slug}>
                <td>
                  <Link href={`/areas/${slug}`}>{nombre}</Link>
                </td>
                <td>{n}</td>
              </tr>
            ))}
            <tr>
              <td>
                <strong>Total</strong>
              </td>
              <td>
                <strong>{TOTAL}</strong>
              </td>
            </tr>
          </tbody>
        </table>
        <p className="small">
          Fuentes: <a href={FUENTE_BUAP}>estructura del EXANI-II para la BUAP, CENEVAL</a>
          {CLINICO?.fuente?.url && (
            <>
              {" "}
              y el <a href={CLINICO.fuente.url}>{CLINICO.fuente.titulo}</a>
            </>
          )}
          . Vale lo que diga la convocatoria de tu año.
        </p>
      </section>

      <section className="pila" aria-labelledby="estudiar">
        <h2 id="estudiar">Por dónde empezar a estudiar</h2>
        <ul className="lista">
          {[...(PREMEDICINA?.consejo.slice(0, 1) ?? []), ...(CLINICO?.consejo ?? [])].map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <p>
          El temario completo, con bibliografía, está en <Link href="/areas/premedicina">Premedicina</Link> y{" "}
          <Link href="/areas/razonamiento-clinico-avanzado">Razonamiento clínico avanzado</Link>. Las fechas del proceso están en{" "}
          <Link href="/examen-admision-buap-2027">examen de admisión BUAP 2027</Link>.
        </p>
      </section>

      <h2>Preguntas resueltas</h2>
      {muestras.length === 0 && (
        <div className="gi-preguntas pila">
          {PREMEDICINA && <PreguntaInteractiva area="Premedicina" muestra={PREMEDICINA.muestra} />}
          {CLINICO && <PreguntaInteractiva area="Razonamiento clínico avanzado" muestra={CLINICO.muestra} />}
        </div>
      )}
      {muestras.map((m, i) => (
        <article key={m.id} className="hoja pila">
          <span className="membrete">
            Pregunta {i + 1} · {m.area}
          </span>
          <Enunciado texto={m.enunciado} />
          <ol className="opciones" type="A">
            {m.opciones.map((o) => (
              <li key={o.opcionId} className={`opcion${o.correcta ? " correcta" : ""}`}>
                <Formula texto={o.texto} />
                {o.correcta && <span className="sem ok"> Correcta</span>}
                {!o.correcta && o.argumentacion && <span className="small"> · <Formula texto={o.argumentacion} /></span>}
              </li>
            ))}
          </ol>
          {m.explicacion && (
            <div className="porque">
              <b>Por qué:</b> <Explicacion texto={m.explicacion} />
            </div>
          )}
        </article>
      ))}
      <section className="pila" aria-labelledby="preguntas">
        <h2 id="preguntas">Preguntas frecuentes</h2>
        {PREGUNTAS.map((q) => (
          <div key={q.p}>
            <h3>{q.p}</h3>
            <p>{q.r}</p>
          </div>
        ))}
      </section>

      <div className="fila">
        <Link className="btn" href="/mini?area=medicina">
          Hacer 18 preguntas sin registrarme
        </Link>
        <Link className="btn sec" href="/diagnostico?area=medicina">
          Crear cuenta y hacer el diagnóstico
        </Link>
      </div>
    </div>
  );
}
