import type { Metadata } from "next";
import Link from "next/link";
import { FUENTE_CENEVAL_EDC, FUENTE_MEXTUDIA_2026 } from "@/lib/fuentes-admision";
import { jsonLd, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";
import {
  Ban, BookOpenCheck, Camera, Check, Clock, Cpu, Eye, Glasses, Laptop, Megaphone, MonitorCheck, Smartphone, Users, Wifi,
} from "lucide-react";
import { Encabezado, HeroEditorial } from "@/components/estilos/editorial";
import { BandaGratis, PreguntasEditorial, RejillaIconos, SellosGratis } from "@/components/estilos/piezas";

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
  { icono: Laptop, titulo: "Computadora", texto: "De escritorio o laptop. No se puede con celular ni tableta." },
  { icono: MonitorCheck, titulo: "Sistema", texto: "Windows 10 de 64 bits, Windows 11 (versión 22H2 o posterior) o macOS 11 a 15." },
  { icono: Cpu, titulo: "Memoria y disco", texto: "Al menos 4 GB de RAM, 800 MB libres en disco y un procesador de dos núcleos." },
  { icono: Camera, titulo: "Cámara y micrófono", texto: "Cámara web y micrófono (no el de unos audífonos)." },
  {
    icono: Wifi,
    titulo: "Internet",
    texto: "Al menos 300 kB/s de subida. No sirve el internet satelital, y compartir datos del celular no se recomienda. Lo mejor es un cable directo al módem.",
  },
  { icono: Clock, titulo: "Hora exacta", texto: "Si la hora de la computadora no está bien, el sistema no te deja entrar." },
];

const CANCELAN = [
  { icono: Users, titulo: "Otra persona en el cuarto", texto: "O hablar con alguien durante el examen." },
  { icono: Eye, titulo: "Salir de cuadro", texto: "Tapar la cámara o apagar el micrófono." },
  { icono: Smartphone, titulo: "Celular y otros aparatos", texto: "Celular, reloj inteligente, audífonos o un segundo monitor." },
  { icono: Megaphone, titulo: "Leer en voz alta", texto: "Las preguntas se leen en silencio." },
  { icono: Glasses, titulo: "Taparte la cara", texto: "Lentes oscuros, gorra o algo que cubra tu rostro." },
  { icono: Ban, titulo: "Material o grabaciones", texto: "Tener material que no está permitido o grabar y compartir preguntas." },
];

/** Laptop con la lista de lo que revisa el examen de práctica oficial. */
function DibujoLaptop() {
  return (
    <svg className="ed-dibujo" viewBox="0 0 420 300" role="img" aria-label="Laptop con la lista de lo que revisa el examen de práctica: cámara, micrófono, internet y hora">
      <rect x="62" y="20" width="296" height="196" rx="12" fill="#0a171e" stroke="#6fd3f2" strokeWidth="3" />
      <circle cx="210" cy="34" r="4" fill="#6fd3f2" />
      <rect x="80" y="48" width="260" height="152" rx="4" fill="#0f212b" />
      {[
        ["Cámara", 70],
        ["Micrófono", 102],
        ["Internet", 134],
        ["Hora exacta", 166],
      ].map(([t, y]) => (
        <g key={t as string}>
          <circle cx="110" cy={y as number} r="11" fill="#00c5f4" />
          <path d={`M104 ${y} l4 4 l8 -8`} stroke="#003b5c" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="132" y={(y as number) + 5} fill="#e6f7fd" fontFamily="system-ui, sans-serif" fontSize="15" fontWeight="700">
            {t}
          </text>
          <rect x="250" y={(y as number) - 4} width="70" height="8" rx="4" fill="#1b3a49" />
          <rect x="250" y={(y as number) - 4} width="70" height="8" rx="4" fill="#5fd08f" />
        </g>
      ))}
      <path d="M30 226 H390 L370 254 H50 Z" fill="#12313f" stroke="#6fd3f2" strokeWidth="3" strokeLinejoin="round" />
      <rect x="182" y="232" width="56" height="8" rx="4" fill="#0a171e" />
      <ellipse cx="210" cy="278" rx="170" ry="8" fill="rgba(0,0,0,.12)" />
    </svg>
  );
}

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
    <div className="editorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Simulador del examen BUAP", "/simulador-examen-buap"]])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS)) }} />
      <HeroEditorial
        ceja="EXANI-II desde casa · BUAP"
        fondo={{ src: "/imagenes/temarios-ccu.webp", ancho: 1174, alto: 719 }}
        titulo={<>Simulador del examen BUAP</>}
        sub={
          <>
            El oficial revisa tu equipo. <u>El nuestro te prepara.</u>
          </>
        }
        cifras={[
          ["<30", "Preguntas del oficial"],
          ["300 kB/s", "Subida mínima"],
          ["4 GB", "RAM mínima"],
          ["5 min", "Margen si se va el internet"],
        ]}
      >
        <SellosGratis />
      </HeroEditorial>

      <section className="ed-papel" aria-labelledby="dos">
        <div className="wrap">
          <Encabezado
            ceja="Dos simuladores"
            titulo={
              <span id="dos">
                Uno revisa tu computadora, <span className="ed-acento">el otro tus temas</span>
              </span>
            }
          >
            <p className="ed-intro">
              Hay dos cosas que se llaman así: el examen de práctica oficial del CENEVAL, que revisa tu computadora antes del examen desde casa, y un
              simulador con preguntas tipo EXANI-II para estudiar.
            </p>
          </Encabezado>
          <div className="ed-dos">
            <article aria-labelledby="oficial">
              <span className="ed-dos-etiqueta">CENEVAL</span>
              <h3 id="oficial">
                <MonitorCheck size={26} strokeWidth={1.75} aria-hidden /> El simulador oficial: el examen de práctica del CENEVAL
              </h3>
              <p>
                Antes del EXANI-II, el CENEVAL te da un examen de práctica en su Navegador Seguro, el programa con el que presentas el examen desde casa.
                Sirve para que conozcas el sistema y detectes fallas técnicas a tiempo.
              </p>
              <ul>
                <li>
                  <Check size={16} aria-hidden /> Menos de 30 preguntas que no tienen que ver con el examen real. No cuenta para tu calificación.
                </li>
                <li>
                  <Check size={16} aria-hidden /> Se hace una sola vez, en la misma computadora y con la misma conexión que usarás en el examen.
                </li>
                <li>
                  <Check size={16} aria-hidden /> No desinstales el Navegador Seguro después: lo necesitas para el examen real.
                </li>
                <li>
                  <Check size={16} aria-hidden /> En 2026 fue el 6 de junio, dos semanas antes del EXANI-II. La fecha de 2027 la dará la convocatoria.
                </li>
              </ul>
            </article>
            <article className="ed-dos-destacado" aria-labelledby="practicar">
              <span className="ed-dos-etiqueta">Gratis · Sin registro</span>
              <h3 id="practicar">
                <BookOpenCheck size={26} strokeWidth={1.75} aria-hidden /> El simulador para estudiar: preguntas tipo EXANI-II
              </h3>
              <p>
                El examen de práctica oficial solo revisa tu equipo, así que no te sirve para estudiar. En Estudiar es Clave practicas con preguntas
                originales en el formato del EXANI-II de la BUAP: tres opciones, una correcta y la explicación de cada una.
              </p>
              <ul>
                <li>
                  <Check size={16} aria-hidden />
                  <span>
                    <Link href="/mini">Mini diagnóstico gratis</Link>: 3 preguntas de cada área de tu examen, en 20 minutos y sin crear cuenta.
                  </span>
                </li>
                <li>
                  <Check size={16} aria-hidden />
                  <span>
                    <Link href="/guia-interactiva-exani-ii">Guía interactiva</Link>: contesta preguntas tipo examen y ve la explicación al momento.
                  </span>
                </li>
                <li>
                  <Check size={16} aria-hidden />
                  <span>
                    <Link href="/areas">Temario por área</Link>: lo que tienes que dominar de cada módulo, con una pregunta resuelta.
                  </span>
                </li>
                <li>
                  <Check size={16} aria-hidden />
                  <span>
                    <Link href="/planes">Planes</Link>: diagnóstico por subáreas, práctica diaria con repaso de errores y simulacro completo con tiempo.
                  </span>
                </li>
              </ul>
              <Link className="ed-boton" href="/mini">
                Empezar gratis
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="ed-papel ed-borde-arriba" aria-labelledby="equipo">
        <div className="wrap">
          <div className="ed-columnas">
            <DibujoLaptop />
            <header className="ed-encabezado" style={{ justifyItems: "start", textAlign: "left", margin: 0 }}>
              <span className="ed-ojo">Antes del examen</span>
              <h2 className="ed-h2" id="equipo">
                Qué necesitas para el examen BUAP <span className="ed-acento">desde casa</span>
              </h2>
              <p className="ed-intro" style={{ marginInline: 0 }}>
                El lugar debe ser un cuarto cerrado, en silencio y bien iluminado, con una pared lisa detrás de ti. No se permiten cibercafés. Antes de
                empezar grabas el cuarto en 360°. Puedes tener dos hojas blancas, lápiz, goma, sacapuntas y una calculadora básica (la del celular no).
              </p>
            </header>
          </div>
          <div style={{ marginTop: 48 }}>
            <RejillaIconos fichas={REQUISITOS} />
          </div>
        </div>
      </section>

      <section className="ed-oscuro" aria-labelledby="cancela">
        <div className="wrap">
          <Encabezado
            ceja="Cuidado"
            titulo={
              <span id="cancela">
                Qué te puede <span className="ed-acento">cancelar el examen</span>
              </span>
            }
          >
            <p className="ed-intro">
              Si se va el internet y vuelve en menos de cinco minutos, sigues donde ibas. Si tarda más o se va la luz, vuelves a entrar con tu mismo folio
              y contraseña, pero el tiempo perdido no se repone.
            </p>
          </Encabezado>
          <RejillaIconos fichas={CANCELAN} tono="oscuro" alerta />
          <p className="ed-letra-chica">Lista según la guía de aplicación del EXANI-II «Examen desde casa» del CENEVAL (enero de 2026).</p>
        </div>
      </section>

      <section className="ed-papel">
        <div className="wrap">
          <BandaGratis />
        </div>
      </section>

      <PreguntasEditorial preguntas={PREGUNTAS} />

      <section className="ed-cierre">
        <div className="wrap">
          <span className="ed-ojo">Siguiente paso</span>
          <h2 className="ed-h2">
            Tu equipo listo. <span className="ed-acento">Tus temas también.</span>
          </h2>
          <SellosGratis />
          <div className="fila" style={{ justifyContent: "center" }}>
            <Link className="ed-boton" href="/mini">
              Hacer el mini diagnóstico
            </Link>
            <Link className="ed-boton sec" href="/convocatoria-buap-2027">
              Ver los pasos de la convocatoria
            </Link>
          </div>
          <p className="ed-letra-chica">
            Fuentes: <a href={FUENTE_CENEVAL_EDC}>guía de aplicación del EXANI-II «Examen desde casa» del CENEVAL (enero de 2026)</a> y el{" "}
            <a href={FUENTE_MEXTUDIA_2026}>resumen de la convocatoria BUAP 2026 de Mextudia</a>. Las reglas pueden cambiar: sigue las instrucciones de
            tu convocatoria y del CENEVAL. Estudiar es Clave no tiene relación con el CENEVAL ni con la BUAP. Mira también el{" "}
            <Link href="/examen-admision-buap-2027">calendario del examen</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
