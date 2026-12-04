import type { Metadata } from "next";
import Link from "next/link";
import { FUENTE_EJE_CENTRAL_2026, FUENTE_MEXTUDIA_2026 } from "@/lib/fuentes-admision";
import { jsonLd, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";

/**
 * «convocatoria buap 2027»: qué hay que hacer para registrarse, paso por paso.
 * Sin fechas de 2027 hasta que salga la convocatoria: los pasos y fechas son
 * del ciclo 2026, marcados como referencia.
 */
export const metadata: Metadata = metaPagina({
  titulo: "Convocatoria BUAP 2027: pasos para registrarte al examen",
  descripcion: "Pasos de la convocatoria BUAP para licenciatura: registro, documentos, pago del examen, validación, pase y resultados, con fechas de 2026 como referencia.",
  ruta: "/convocatoria-buap-2027",
});

/** Pasos del proceso 2026: [paso, fechas 2026, qué haces]. */
const PASOS: [string, string, string][] = [
  ["Lee la convocatoria", "23 de febrero", "La BUAP la publica en su sitio de admisión. Ahí vienen las fechas, el costo y los requisitos de tu carrera."],
  [
    "Registro de carreras con requisitos adicionales",
    "2 al 7 de marzo",
    "Solo si tu carrera pide algo más, como Medicina, Enfermería, Estomatología o Música. Revisa en la convocatoria si es tu caso.",
  ],
  ["Cuestionario de contexto", "3 de marzo al 16 de abril", "Es obligatorio y se contesta en línea, en la liga del CENEVAL que da la convocatoria."],
  [
    "Registro general",
    "21 al 28 de abril",
    "En autoservicios de la BUAP creas tu usuario, eliges carrera, modalidad y sede, y subes tus documentos. Los días se reparten por la letra inicial de tu CURP.",
  ],
  ["Pago del examen", "21 al 29 de abril", "Con la póliza que genera el sistema. Si pagas por transferencia, hazlo con días de anticipación: tarda en reflejarse."],
  ["Validación de documentos", "22 de abril al 4 de mayo", "Revisa tu estatus cada día. Si un documento sale con observaciones, corrígelo cuanto antes."],
  ["Imprime tu pase al examen", "25 al 27 de mayo", "Es el formato de asignación con tus datos para el examen."],
  ["Examen de práctica", "6 de junio", "Una prueba corta del CENEVAL para revisar tu equipo y tu conexión. No cuenta para tu calificación."],
  ["EXANI-II desde casa", "20 al 27 de junio", "El examen real, en línea, con cámara y micrófono."],
  ["Resultados", "18 de julio", "Se consultan en autoservicios con tu usuario y contraseña."],
];

const DOCUMENTOS = [
  "Fotografía reciente a color, de frente y con fondo blanco liso, sin lentes ni gorra. Una selfie no sirve.",
  "Identificación oficial con foto: INE, credencial de estudiante, licencia, cartilla o pasaporte.",
  "Comprobante del cuestionario de contexto, si el sistema lo pide.",
  "Los documentos extra que pida tu carrera, si es una de las que tienen requisitos adicionales.",
];

const PREGUNTAS = [
  {
    p: "¿Ya salió la convocatoria BUAP 2027?",
    r: "Todavía no. La de 2026 se publicó el 23 de febrero, así que la de 2027 se espera para inicios de año. Las fechas de esta página son las de 2026 y sirven de referencia.",
  },
  {
    p: "¿Cuánto cuesta el examen de admisión de la BUAP?",
    r: "En 2026 el examen costó 750 pesos, pagados con la póliza que genera el sistema. El costo de 2027 lo dirá la convocatoria.",
  },
  {
    p: "¿Qué documentos piden para el registro?",
    r: "Una fotografía reciente con fondo blanco, una identificación oficial con foto y, si el sistema lo pide, el comprobante del cuestionario de contexto. Algunas carreras piden documentos adicionales.",
  },
  {
    p: "¿Puedo cambiar de carrera después de registrarme?",
    r: "En 2026 no se permitían cambios de carrera después del registro. Antes de registrarte, revisa qué examen te toca según tu carrera.",
  },
  {
    p: "¿Qué examen presento después de registrarme?",
    r: "El EXANI-II del CENEVAL en su versión para la BUAP: 190 preguntas, o 210 si vas por Medicina, que en 2026 se presentó en línea desde casa.",
  },
];

export default function Convocatoria2027() {
  return (
    <div className="wrap band pila angosto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Convocatoria BUAP 2027", "/convocatoria-buap-2027"]])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS)) }} />
      <h1 style={{ fontSize: "clamp(32px,5vw,56px)" }}>Convocatoria BUAP 2027: pasos para registrarte</h1>
      <p className="lead">
        Qué tienes que hacer, y en qué orden, para presentar el examen de admisión a licenciatura de la BUAP. La convocatoria 2027 todavía no sale: los
        pasos y las fechas son los de 2026, para que sepas qué esperar y no se te pase nada.
      </p>

      <section className="pila" aria-labelledby="pasos">
        <h2 id="pasos">Los pasos de la convocatoria, en orden</h2>
        <ol className="lista">
          {PASOS.map(([paso, fecha, que]) => (
            <li key={paso}>
              <strong>{paso}</strong> (en 2026: {fecha}). {que}
            </li>
          ))}
        </ol>
        <p className="small">
          ¿Quieres solo las fechas y la estructura del examen? Están en <Link href="/examen-admision-buap-2027">Examen de admisión BUAP 2027</Link>.
        </p>
      </section>

      <section className="pila" aria-labelledby="documentos">
        <h2 id="documentos">Documentos para el registro</h2>
        <ul className="lista">
          {DOCUMENTOS.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </section>

      <section className="pila" aria-labelledby="antes">
        <h2 id="antes">Qué hacer antes de que salga la convocatoria</h2>
        <ol className="lista">
          <li>
            Decide tu carrera y tu sede. Revisa en <Link href="/carreras#todas">todas las carreras</Link> qué área de examen te toca, y si vas a
            estudiar fuera de Puebla capital, mira las <Link href="/carreras/sedes">carreras de cada sede</Link>.
          </li>
          <li>Ten lista tu identificación oficial y tómate la fotografía con fondo blanco.</li>
          <li>
            Revisa que tu computadora sirva para el <Link href="/simulador-examen-buap">examen desde casa</Link>: cámara, micrófono e internet
            estable.
          </li>
          <li>
            Empieza a estudiar: haz el <Link href="/mini">mini diagnóstico gratis</Link> para saber qué área te cuesta más y revisa el{" "}
            <Link href="/areas">temario</Link>.
          </li>
        </ol>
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
        Fuentes: <a href={FUENTE_EJE_CENTRAL_2026}>nota de Eje Central sobre la convocatoria BUAP 2026</a> y el{" "}
        <a href={FUENTE_MEXTUDIA_2026}>resumen de la convocatoria 2026 de Mextudia</a>. Estudiar es Clave no tiene relación con la BUAP: la
        convocatoria oficial de tu año es la que manda.
      </p>
      <div className="fila">
        <Link className="btn" href="/mini">
          Hacer el mini diagnóstico gratis
        </Link>
        <Link className="btn sec" href="/examen-admision-buap-2027">
          Ver el calendario y el examen
        </Link>
      </div>
    </div>
  );
}
