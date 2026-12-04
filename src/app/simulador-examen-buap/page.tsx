import type { Metadata } from "next";
import Link from "next/link";
import { FUENTE_CENEVAL_EDC, FUENTE_MEXTUDIA_2026 } from "@/lib/fuentes-admision";
import { jsonLd, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";

/**
 * «simulador examen buap»: hay dos cosas que se llaman así. El examen de
 * práctica oficial (CENEVAL, para revisar el equipo del examen desde casa) y
 * un simulador para estudiar. Aquí se explican los dos y los requisitos del
 * examen desde casa, según la guía de aplicación del CENEVAL de 2026.
 */
export const metadata: Metadata = metaPagina({
  titulo: "Simulador examen BUAP: el oficial y uno para practicar gratis",
  descripcion: "Qué es el simulador oficial del examen BUAP, qué equipo pide el examen desde casa, qué lo cancela y cómo practicar preguntas del EXANI-II gratis.",
  ruta: "/simulador-examen-buap",
});

const REQUISITOS = [
  "Computadora de escritorio o laptop. No se puede con celular ni tableta.",
  "Windows 10 de 64 bits, Windows 11 (versión 22H2 o posterior) o macOS 11 a 15.",
  "Al menos 4 GB de RAM, 800 MB libres en disco y un procesador de dos núcleos.",
  "Cámara web y micrófono (no el de unos audífonos).",
  "Internet con al menos 300 kB/s de subida. No sirve el internet satelital, y compartir datos del celular no se recomienda. Lo mejor es un cable directo al módem.",
  "La hora de la computadora debe estar exacta: si no, el sistema no te deja entrar.",
];

const CANCELAN = [
  "Que haya otra persona en el cuarto o hablar con alguien.",
  "Salir de cuadro, tapar la cámara o apagar el micrófono.",
  "Usar celular, reloj inteligente, audífonos o un segundo monitor.",
  "Leer las preguntas en voz alta.",
  "Usar lentes oscuros, gorra o algo que tape tu cara.",
  "Tener material que no está permitido o grabar y compartir preguntas.",
];

const PREGUNTAS = [
  {
    p: "¿Qué es el simulador oficial del examen BUAP?",
    r: "Es el examen de práctica del CENEVAL: una prueba corta, de menos de 30 preguntas, para que conozcas el sistema y revises que tu computadora y tu internet funcionan. No cuenta para tu calificación y no da resultados.",
  },
  {
    p: "¿El examen de práctica de la BUAP es obligatorio?",
    r: "El CENEVAL pide hacerlo una sola vez, en la misma computadora y con la misma conexión que usarás en el examen real. Si no lo haces, asumes el riesgo de que algo falle el día del examen.",
  },
  {
    p: "¿Cuándo es el simulador de la BUAP?",
    r: "Lo marca la convocatoria. En 2026 el examen de práctica fue el 6 de junio, dos semanas antes del EXANI-II (20 al 27 de junio).",
  },
  {
    p: "¿Qué pasa si se va el internet durante el examen?",
    r: "Si vuelve en menos de cinco minutos, sigues donde ibas. Si tarda más o se va la luz, el sistema se cierra: espera a que regrese y vuelve a entrar con tu mismo folio y contraseña. El tiempo perdido no se repone.",
  },
  {
    p: "¿Dónde practico preguntas como las del examen de la BUAP?",
    r: "El examen de práctica oficial no trae preguntas del examen real. Para estudiar, en Estudiar es Clave tienes un mini diagnóstico gratis con preguntas tipo EXANI-II de tu área, con la explicación de cada opción.",
  },
];

export default function SimuladorBuap() {
  return (
    <div className="wrap band pila angosto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Simulador del examen BUAP", "/simulador-examen-buap"]])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS)) }} />
      <h1 style={{ fontSize: "clamp(32px,5vw,56px)" }}>Simulador del examen BUAP</h1>
      <p className="lead">
        Cuando se habla del «simulador de la BUAP» se habla de dos cosas distintas: el examen de práctica oficial, que revisa tu computadora antes
        del examen desde casa, y un simulador para estudiar las preguntas. Aquí tienes los dos.
      </p>

      <section className="pila" aria-labelledby="oficial">
        <h2 id="oficial">El simulador oficial: el examen de práctica del CENEVAL</h2>
        <p>
          Antes del EXANI-II, el CENEVAL te da un examen de práctica en su <strong>Navegador Seguro</strong>, el programa con el que presentas el
          examen desde casa. Sirve para que conozcas el sistema y detectes fallas técnicas a tiempo. Tiene menos de 30 preguntas, que no tienen que
          ver con el examen real, y <strong>no cuenta para tu calificación</strong>.
        </p>
        <ul className="lista">
          <li>Se hace una sola vez, en la misma computadora y con la misma conexión que usarás en el examen.</li>
          <li>No desinstales el Navegador Seguro después: lo necesitas para el examen real.</li>
          <li>En 2026 fue el 6 de junio, dos semanas antes del EXANI-II. La fecha de 2027 la dará la convocatoria.</li>
        </ul>
      </section>

      <section className="pila" aria-labelledby="equipo">
        <h2 id="equipo">Qué necesitas para el examen BUAP desde casa</h2>
        <ul className="lista">
          {REQUISITOS.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <p>
          El lugar debe ser un cuarto cerrado, en silencio y bien iluminado, con una pared lisa detrás de ti. No se permiten cibercafés. Antes de
          empezar grabas el cuarto en 360°. Puedes tener dos hojas blancas, lápiz, goma, sacapuntas y una calculadora básica (la del celular no).
        </p>
      </section>

      <section className="pila" aria-labelledby="cancela">
        <h2 id="cancela">Qué te puede cancelar el examen</h2>
        <ul className="lista">
          {CANCELAN.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <p>
          Si se va el internet y vuelve en menos de cinco minutos, sigues donde ibas. Si tarda más o se va la luz, vuelves a entrar con tu mismo folio
          y contraseña, pero el tiempo perdido no se repone.
        </p>
      </section>

      <section className="pila" aria-labelledby="practicar">
        <h2 id="practicar">El simulador para estudiar: preguntas tipo EXANI-II</h2>
        <p>
          El examen de práctica oficial revisa tu computadora, no lo que sabes. Para estudiar, en Estudiar es Clave practicas con preguntas originales
          con el mismo formato del EXANI-II de la BUAP: tres opciones, una sola correcta y la explicación de por qué cada opción es correcta o no.
        </p>
        <ul className="lista">
          <li>
            <Link href="/mini">Mini diagnóstico gratis</Link>: 3 preguntas de cada área de tu examen, en 20 minutos y sin crear cuenta.
          </li>
          <li>
            <Link href="/guia-interactiva-exani-ii">Guía interactiva</Link>: contesta preguntas tipo examen y ve la explicación al momento.
          </li>
          <li>
            <Link href="/areas">Temario por área</Link>: lo que tienes que dominar de cada módulo, con una pregunta resuelta.
          </li>
          <li>
            <Link href="/planes">Planes</Link>: diagnóstico por subáreas, práctica diaria con repaso de errores y simulacro completo con tiempo.
          </li>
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
        Fuentes: <a href={FUENTE_CENEVAL_EDC}>guía de aplicación del EXANI-II «Examen desde casa» del CENEVAL (enero de 2026)</a> y el{" "}
        <a href={FUENTE_MEXTUDIA_2026}>resumen de la convocatoria BUAP 2026 de Mextudia</a>. Las reglas pueden cambiar: sigue las instrucciones de
        tu convocatoria y del CENEVAL. Estudiar es Clave no tiene relación con el CENEVAL ni con la BUAP. Mira también los{" "}
        <Link href="/convocatoria-buap-2027">pasos de la convocatoria</Link> y el <Link href="/examen-admision-buap-2027">calendario del examen</Link>.
      </p>
      <div className="fila">
        <Link className="btn" href="/mini">
          Hacer el mini diagnóstico gratis
        </Link>
        <Link className="btn sec" href="/convocatoria-buap-2027">
          Ver los pasos de la convocatoria
        </Link>
      </div>
    </div>
  );
}
