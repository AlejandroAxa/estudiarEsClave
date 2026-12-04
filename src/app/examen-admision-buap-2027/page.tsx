import type { Metadata } from "next";
import Link from "next/link";
import { AREAS, COMUNES_BUAP, ESTRUCTURAS_BUAP, FUENTE_BUAP } from "@/lib/areas-exani";
import { ciclo } from "@/lib/consultas";
import { formatoFecha } from "@/lib/fechas";
import { SEDES } from "@/lib/sedes";
import { jsonLd, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";
import { BadgeCheck, Briefcase, CalendarDays, DraftingCompass, Microscope, Stethoscope, UsersRound, ClipboardList, CreditCard, FileText, Laptop, MonitorCheck, Printer, Trophy, UserPlus } from "lucide-react";
import { Encabezado, HeroEditorial } from "@/components/estilos/editorial";
import { BandaGratis, BarraReparto, LineaTiempo, PreguntasEditorial, SellosGratis, TarjetasRuta, type Parte, type Ruta } from "@/components/estilos/piezas";
import { AREAS_GENERALES } from "@/lib/areas-generales";
import { acentoDe } from "@/components/ilustracion-area";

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
const ICONOS_CALENDARIO = [FileText, ClipboardList, ClipboardList, UserPlus, CreditCard, BadgeCheck, Printer, MonitorCheck, Laptop, Trophy];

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

const ICONO_AREA: Record<string, typeof Briefcase> = {
  "ciencias-economico-administrativas": Briefcase,
  "ciencias-sociales-y-humanidades": UsersRound,
  "ciencias-naturales-y-de-salud": Microscope,
  "ingenierias-y-ciencias-exactas": DraftingCompass,
};

/** Una tarjeta por área de conocimiento y otra para Medicina, con carreras de ejemplo y cómo queda su examen. */
const RUTAS: Ruta[] = [
  ...ESTRUCTURAS_BUAP.map((e) => {
    const ag = AREAS_GENERALES.find((a) => a.slug === e.modulo);
    return {
      href: `/carreras/${e.modulo}`,
      icono: ICONO_AREA[e.modulo] ?? Briefcase,
      acento: ag?.acento ?? acentoDe(e.modulo),
      titulo: e.area,
      ejemplos: (ag?.grupos ?? [])
        .map((g) => g.carreras.find((c) => c !== "Medicina"))
        .filter((c): c is string => Boolean(c))
        .slice(0, 3),
      modulos: [
        [nombreArea(e.general), 24],
        [nombreArea(e.modulo), 24],
      ] as [string, number][],
      comunes: TOTAL_COMUNES,
    };
  }),
  {
    href: "/carreras/medicina",
    icono: Stethoscope,
    acento: "#F4B8D9",
    titulo: "Medicina",
    ejemplos: ["Médico Cirujano"],
    modulos: [
      ["Premedicina", 48],
      ["Razonamiento clínico avanzado", 20],
    ],
    comunes: TOTAL_COMUNES,
  },
];

/** Colores de la barra de reparto: los de cada área y dos tonos de cian para los módulos de tu carrera. */
const REPARTO: Parte[] = [
  ...COMUNES_BUAP.map(([slug, nombre, n]) => ({
    nombre: nombre.replace(/ \(.*\)$/, ""),
    n,
    color: slug === "ingles" ? "#a9b6bc" : acentoDe(slug),
    href: `/areas/${slug}`,
    nota: slug === "ingles" ? "Diagnóstico: no suma a tu puntaje" : undefined,
  })),
  { nombre: "Módulo general de tu área", n: 24, color: "#6fd3f2", nota: "Ciencias sociales o Ciencias experimentales" },
  { nombre: "Módulo de tu área de conocimiento", n: 24, color: "#00c5f4", nota: "Uno de cuatro, según tu carrera" },
];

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
    <div className="editorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Examen de admisión BUAP 2027", "/examen-admision-buap-2027"]])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS)) }} />
      <HeroEditorial
        ceja="Licenciatura · EXANI-II del CENEVAL"
        fondo={{ src: "/imagenes/arena-buap.webp", ancho: 1500, alto: 1000 }}
        titulo={<>Examen de admisión BUAP 2027</>}
        sub={
          <>
            Cuándo es, qué examen aplica y <u>qué estudiar</u>
          </>
        }
        cifras={[
          ["190", "Preguntas (210 Medicina)"],
          ["5 h", "Tiempo máximo"],
          ["3", "Opciones por pregunta"],
          ["0", "Puntos menos por error"],
        ]}
      >
        <SellosGratis />
      </HeroEditorial>

      <section className="ed-papel">
        <div className="wrap">
          <p className="ed-intro ed-angosto" style={{ marginTop: 0, marginBottom: 48, textAlign: "center", fontSize: 19 }}>
            Para entrar a licenciatura en la BUAP presentas el EXANI-II del CENEVAL: 190 preguntas (210 si vas por Medicina) en hasta 5 horas. La
            fecha de 2027 sale en la convocatoria; mientras tanto, el calendario de 2026 te da una buena idea de los tiempos.
          </p>
          <BandaGratis />
        </div>
      </section>

      <section className="ed-papel ed-borde-arriba" aria-labelledby="cuando">
        <div className="wrap">
          <Encabezado
            ceja="Calendario"
            titulo={
              <span id="cuando">
                ¿Cuándo es el examen de la <span className="ed-acento">BUAP 2027?</span>
              </span>
            }
          >
            {c?.fechaExamen ? (
              <p className="ed-intro">
                La fecha que tenemos para 2027 es el <strong>{formatoFecha(c.fechaExamen)}</strong>. Confírmala siempre en la convocatoria oficial. Abajo,
                el calendario de 2026 para que veas cuánto tarda cada etapa.
              </p>
            ) : (
              <p className="ed-intro">
                Todavía no hay fecha oficial: la BUAP la publica en su convocatoria, que en 2026 salió el 23 de febrero. Este fue el calendario de
                licenciatura de 2026. Sirve para darte una idea de los tiempos, pero las fechas de 2027 pueden cambiar.
              </p>
            )}
          </Encabezado>
          <LineaTiempo
            etiquetaFecha="En 2026"
            hitos={CALENDARIO_2026.map(([etapa, fecha], i) => ({ icono: ICONOS_CALENDARIO[i] ?? CalendarDays, titulo: etapa, fecha: `2026: ${fecha}` }))}
          />
          <p className="ed-letra-chica">
            Fuente: <a href={FUENTE_2026}>nota de Eje Central sobre la convocatoria BUAP 2026</a> (25 de febrero de 2026). Qué hacer en cada etapa:{" "}
            <Link href="/convocatoria-buap-2027">pasos de la convocatoria</Link>.
          </p>
        </div>
      </section>

      <section className="ed-oscuro" aria-labelledby="cuantas">
        <div className="wrap">
          <Encabezado
            ceja="El examen"
            titulo={
              <span id="cuantas">
                ¿Cuántas preguntas tiene <span className="ed-acento">el examen de la BUAP?</span>
              </span>
            }
          >
            <p className="ed-intro" id="que-examen">
              Para licenciatura, la BUAP aplica el <Link href="/guia">EXANI-II del CENEVAL</Link> en su versión para la BUAP. Todos presentan las
              mismas áreas comunes y, además, dos módulos que dependen del área de conocimiento de tu carrera. Son 190 preguntas, o 210 si vas por{" "}
              <Link href="/carreras/medicina">Medicina</Link>, que tiene una evaluación propia en dos etapas.
            </p>
          </Encabezado>
          <BarraReparto partes={REPARTO} etiqueta="Reparto de las 190 preguntas del EXANI-II de la BUAP" />
          <p className="ed-letra-chica">
            Fuente: <a href={FUENTE_BUAP}>estructura del EXANI-II para la BUAP, CENEVAL</a>.
          </p>
        </div>
      </section>

      <section className="ed-papel" aria-labelledby="temario">
        <div className="wrap">
          <Encabezado
            ceja="Temario"
            titulo={
              <span id="temario">
                Temario del examen BUAP <span className="ed-acento">por área</span>
              </span>
            }
          >
            <p className="ed-intro">Los dos módulos que presentas dependen del área de tu carrera. Busca la tuya y tócala para ver sus carreras, el temario de cada módulo y una pregunta resuelta.</p>
          </Encabezado>
          <TarjetasRuta rutas={RUTAS} />
          <p className="ed-letra-chica">
            Todo el temario está en <Link href="/areas">Temario del EXANI-II</Link>. Si no sabes en qué área cae tu carrera, búscala en{" "}
            <Link href="/carreras#todas">todas las carreras</Link>. Si vas a estudiar fuera de Puebla capital, mira las{" "}
            <Link href="/carreras/sedes">carreras de las {SEDES.length} sedes regionales</Link>.
          </p>
        </div>
      </section>

      <PreguntasEditorial preguntas={PREGUNTAS} />

      <section className="ed-cierre">
        <div className="wrap">
          <span className="ed-ojo">Siguiente paso</span>
          <h2 className="ed-h2">
            Mide cómo vas <span className="ed-acento">antes de la convocatoria.</span>
          </h2>
          <SellosGratis />
          <div className="fila" style={{ justifyContent: "center" }}>
            <Link className="ed-boton" href="/mini">
              Hacer el mini diagnóstico
            </Link>
            <Link className="ed-boton sec" href="/guia-interactiva-exani-ii">
              Abrir la guía interactiva
            </Link>
          </div>
          <p className="ed-letra-chica">
            Antes del examen hay un examen de práctica oficial para revisar tu equipo: mira <Link href="/simulador-examen-buap">el simulador del examen BUAP</Link>.
            ¿Todavía vas en la prepa? Mira <Link href="/examen-buap-2027-preparatoria">cómo prepararte desde la preparatoria</Link>. Estudiar es Clave no
            tiene relación con el CENEVAL ni con la BUAP, y ante cualquier diferencia vale la convocatoria de tu año.
          </p>
        </div>
      </section>
    </div>
  );
}
