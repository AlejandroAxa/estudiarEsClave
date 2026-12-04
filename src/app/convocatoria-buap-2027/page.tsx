import type { Metadata } from "next";
import Link from "next/link";
import { FUENTE_EJE_CENTRAL_2026, FUENTE_MEXTUDIA_2026 } from "@/lib/fuentes-admision";
import { jsonLd, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";
import {
  BadgeCheck, BookOpenCheck, Camera, ClipboardList, CreditCard, FileText, FolderPlus, GraduationCap, IdCard, Laptop, MapPin, MonitorCheck,
  Printer, Trophy, UserPlus,
} from "lucide-react";
import { Encabezado, HeroEditorial } from "@/components/estilos/editorial";
import { BandaGratis, LineaTiempo, PreguntasEditorial, RejillaIconos, SellosGratis } from "@/components/estilos/piezas";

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

const ICONOS_PASOS = [FileText, FolderPlus, ClipboardList, UserPlus, CreditCard, BadgeCheck, Printer, MonitorCheck, Laptop, Trophy];

const DOCUMENTOS = [
  { icono: Camera, titulo: "Fotografía", texto: "Reciente, a color, de frente y con fondo blanco liso, sin lentes ni gorra. Una selfie no sirve." },
  { icono: IdCard, titulo: "Identificación oficial", texto: "Con foto: INE, credencial de estudiante, licencia, cartilla o pasaporte." },
  { icono: ClipboardList, titulo: "Cuestionario de contexto", texto: "El comprobante, si el sistema lo pide." },
  { icono: FolderPlus, titulo: "Requisitos de tu carrera", texto: "Los documentos extra, si tu carrera es de las que tienen requisitos adicionales." },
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
    <div className="editorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Convocatoria BUAP 2027", "/convocatoria-buap-2027"]])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS)) }} />
      <HeroEditorial
        ceja="Licenciatura · Admisión 2027"
        fondo={{ src: "/imagenes/campus-multiaulas.webp", ancho: 2400, alto: 1600 }}
        titulo={<>Convocatoria BUAP 2027: pasos para registrarte</>}
        sub={
          <>
            Diez trámites, <u>en orden</u>
          </>
        }
        cifras={[
          ["10", "Pasos del proceso"],
          ["$750", "Costo del examen en 2026"],
          ["23 feb", "Salió la de 2026"],
          ["18 jul", "Resultados en 2026"],
        ]}
      >
        <SellosGratis />
      </HeroEditorial>

      <section className="ed-papel">
        <div className="wrap">
          <p className="ed-intro ed-angosto" style={{ marginTop: 0, marginBottom: 48, textAlign: "center", fontSize: 19 }}>
            Estos son los trámites, en orden, para presentar el examen de admisión a licenciatura de la BUAP. La convocatoria 2027 todavía no sale, así
            que las fechas son las de 2026 y te sirven para calcular los tiempos.
          </p>
          <BandaGratis titulo="Mientras sale la convocatoria, practica" />
        </div>
      </section>

      <section className="ed-oscuro" aria-labelledby="pasos">
        <div className="wrap">
          <Encabezado
            ceja="Paso a paso"
            titulo={
              <span id="pasos">
                Los pasos de la convocatoria, <span className="ed-acento">en orden</span>
              </span>
            }
          />
          <LineaTiempo
            etiquetaFecha="Fechas de 2026"
            hitos={PASOS.map(([paso, fecha, que], i) => ({ icono: ICONOS_PASOS[i] ?? FileText, titulo: paso, fecha: `2026: ${fecha}`, texto: que }))}
          />
          <p className="ed-letra-chica">
            ¿Quieres solo las fechas y la estructura del examen? Están en <Link href="/examen-admision-buap-2027">Examen de admisión BUAP 2027</Link>.
          </p>
        </div>
      </section>

      <section className="ed-papel" aria-labelledby="documentos">
        <div className="wrap">
          <Encabezado
            ceja="Ten a la mano"
            titulo={
              <span id="documentos">
                Documentos <span className="ed-acento">para el registro</span>
              </span>
            }
          />
          <RejillaIconos fichas={DOCUMENTOS} />
        </div>
      </section>

      <section className="ed-papel ed-borde-arriba" aria-labelledby="antes">
        <div className="wrap">
          <Encabezado
            ceja="Desde hoy"
            titulo={
              <span id="antes">
                Qué hacer antes de que <span className="ed-acento">salga la convocatoria</span>
              </span>
            }
          />
          <RejillaIconos
            fichas={[
              {
                icono: MapPin,
                titulo: "Decide tu carrera y tu sede",
                texto: (
                  <>
                    Revisa en <Link href="/carreras#todas">todas las carreras</Link> qué área de examen te toca, y si vas a estudiar fuera de Puebla
                    capital, mira las <Link href="/carreras/sedes">carreras de cada sede</Link>.
                  </>
                ),
              },
              { icono: IdCard, titulo: "Prepara tus documentos", texto: "Ten lista tu identificación oficial y tómate la fotografía con fondo blanco." },
              {
                icono: Laptop,
                titulo: "Revisa tu computadora",
                texto: (
                  <>
                    Que sirva para el <Link href="/simulador-examen-buap">examen desde casa</Link>: cámara, micrófono e internet estable.
                  </>
                ),
              },
              {
                icono: BookOpenCheck,
                titulo: "Empieza a estudiar",
                texto: (
                  <>
                    Haz el <Link href="/mini">mini diagnóstico gratis</Link>, sin registro, para saber qué área te cuesta más, y revisa el{" "}
                    <Link href="/areas">temario</Link>.
                  </>
                ),
              },
            ]}
          />
        </div>
      </section>

      <PreguntasEditorial preguntas={PREGUNTAS} />

      <section className="ed-cierre">
        <div className="wrap">
          <span className="ed-ojo">
            <GraduationCap size={14} aria-hidden style={{ verticalAlign: -2, marginRight: 6 }} />
            Siguiente paso
          </span>
          <h2 className="ed-h2">
            Llega a la convocatoria <span className="ed-acento">sabiendo qué estudiar.</span>
          </h2>
          <SellosGratis />
          <div className="fila" style={{ justifyContent: "center" }}>
            <Link className="ed-boton" href="/mini">
              Hacer el mini diagnóstico
            </Link>
            <Link className="ed-boton sec" href="/examen-admision-buap-2027">
              Ver el calendario y el examen
            </Link>
          </div>
          <p className="ed-letra-chica">
            Fuentes: <a href={FUENTE_EJE_CENTRAL_2026}>nota de Eje Central sobre la convocatoria BUAP 2026</a> y el{" "}
            <a href={FUENTE_MEXTUDIA_2026}>resumen de la convocatoria 2026 de Mextudia</a>. Estudiar es Clave no tiene relación con la BUAP. Si algo
            cambia, vale lo que diga la convocatoria oficial de tu año.
          </p>
        </div>
      </section>
    </div>
  );
}
