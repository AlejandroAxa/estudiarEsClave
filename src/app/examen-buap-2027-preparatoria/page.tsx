import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { jsonLd, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";
import { COMUNES_BUAP, ESTRUCTURAS_BUAP, FUENTE_BUAP, areaPorSlug } from "@/lib/areas-exani";
import { Encabezado, HeroEditorial } from "@/components/estilos/editorial";
import { SellosGratis } from "@/components/estilos/piezas";

/**
 * Página para quien busca «BUAP 2027 preparatoria» y está en la prepa: le
 * explica el EXANI-II que presentará en 2027 para entrar a la licenciatura.
 * No promete nada sobre la admisión a las preparatorias BUAP (ese es otro
 * examen, el de nivel medio superior); solo lo aclara y lleva a /prepa.
 * Cifras tomadas de COMUNES_BUAP y ESTRUCTURAS_BUAP (página del CENEVAL para
 * la BUAP). Sin fechas, precios ni cupos de 2027: la convocatoria no ha salido.
 */
export const metadata: Metadata = metaPagina({
  titulo: "Examen BUAP 2027 si estás en la preparatoria: EXANI-II",
  descripcion:
    "Vas en la prepa y en 2027 presentas el examen BUAP: los módulos del EXANI-II, el de tu área, cómo organizar tu último año y un simulador gratis.",
  ruta: "/examen-buap-2027-preparatoria",
});

const RUTA = "/examen-buap-2027-preparatoria";

/** Nota sobre la convocatoria 2026 de nivel medio superior (nombre del examen de prepa). */
const NOTA_PREPA_2026 =
  "https://www.ejecentral.com.mx/nuestro-eje/convocatoria-buap-2026-nivel-medio-superior-fechas-clave-registro-y-requisitos-para-el-exani-i";

const TOTAL_COMUNES = COMUNES_BUAP.reduce((s, [, , n]) => s + n, 0);

/** Qué mide cada módulo común, en corto. */
const QUE_MIDE: Record<string, string> = {
  "comprension-lectora": "Entender textos de estudio, literarios y de participación social: qué dicen, cómo lo dicen y para qué.",
  "redaccion-indirecta": "Reconocer cómo se escribe bien (orden de ideas, puntuación, concordancia, conectores) sin redactar tú.",
  "pensamiento-matematico": "Pasar situaciones a operaciones: proporciones, álgebra, geometría y datos.",
  "habilidades-blandas": "Solo en la BUAP: patrones, pensamiento crítico y cómo decidir en equipo y bajo presión.",
  ingles: "Lo presentan todos, pero es diagnóstico: no suma a tu puntaje.",
};

/** Plan por semestre para quien está en la prepa. Sin fechas: dependen de la convocatoria. */
const PLAN: [string, string][] = [
  ["Ahora:", "haz el mini diagnóstico para saber cuál de los cinco módulos te cuesta más. Son 20 minutos y no necesitas cuenta."],
  ["Elige tu área de conocimiento.", "La carrera decide cuál de las cuatro áreas de la BUAP presentas, y con ella tus dos módulos de 24 preguntas."],
  ["Practica poco y diario.", "Diez preguntas al día de tu prioridad rinden más que un repaso largo el fin de semana."],
  ["Usa la prepa a tu favor.", "Lo que ves en lectura, matemáticas y ciencias en clase es lo mismo que pide el examen: estúdialo pensando en él."],
  ["Cuando salga la convocatoria,", "revisa fechas y requisitos en el sitio de la BUAP y haz un simulacro completo con tiempo unas semanas antes."],
];

const PREGUNTAS: { p: string; r: React.ReactNode }[] = [
  {
    p: "¿Qué examen presento en la BUAP si termino la prepa en 2027?",
    r: (
      <>
        Para entrar a la licenciatura en la BUAP se presenta el EXANI-II del CENEVAL. La estructura para la BUAP está en{" "}
        <a href={FUENTE_BUAP} target="_blank" rel="noopener noreferrer">
          la página del CENEVAL para la BUAP
        </a>
        . Confirma la del ciclo 2027 cuando se publique la convocatoria.
      </>
    ),
  },
  {
    p: "¿Cuántas preguntas tiene el examen BUAP de licenciatura?",
    r: `Son 190 reactivos de tres opciones y hasta 5 horas: cinco módulos comunes (${TOTAL_COMUNES} reactivos, de los que Inglés no cuenta) y dos módulos de 24 según tu área de conocimiento. Medicina va aparte y suma 210.`,
  },
  {
    p: "¿Cuáles son los cinco módulos comunes?",
    r: "Comprensión lectora (30), Redacción indirecta (30), Pensamiento matemático (30), Habilidades blandas y toma de decisiones (22) e Inglés (30, solo diagnóstico). Los presentan todos los aspirantes, sin importar la carrera.",
  },
  {
    p: "¿Ya salió la convocatoria BUAP 2027?",
    r: "Todavía no. Las fechas, el costo y los requisitos del ciclo 2027 solo los da la BUAP en su convocatoria; aquí no publicamos fechas que no estén confirmadas.",
  },
  {
    p: "¿Qué puntaje necesito para entrar a la BUAP?",
    r: "No hay un puntaje fijo. La BUAP admite según el cupo de cada carrera y el puntaje de los aspirantes de ese año, así que el corte cambia por carrera y por ciclo. Lo que sí puedes controlar es subir en tus módulos más débiles.",
  },
  {
    p: "¿Este examen sirve para entrar a una preparatoria BUAP?",
    r: (
      <>
        No. Para entrar a una preparatoria o bachillerato de la BUAP se presenta el examen de nivel medio superior, que en 2026 se llamó EXANI-I-BUAP (
        <a href={NOTA_PREPA_2026} target="_blank" rel="noopener noreferrer">
          nota sobre la convocatoria 2026
        </a>
        ). Si es tu caso, ve a nuestra <Link href="/prepa">ruta de prepa</Link>.
      </>
    ),
  },
  {
    p: "¿El simulador es gratis?",
    r: "El mini diagnóstico (15 preguntas, 18 si vas por Medicina) y 15 preguntas de práctica al día son gratis. Las preguntas son originales, revisadas por docentes, con el mismo formato del EXANI-II.",
  },
];

export default function Buap2027Preparatoria() {
  return (
    <div className="editorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            ldMigas([
              ["Guía del examen", "/guia"],
              ["Examen BUAP 2027 desde la preparatoria", RUTA],
            ]),
          ),
        }}
      />
      <HeroEditorial
        ceja="Vas en la preparatoria · EXANI-II"
        titulo={
          <>
            Examen BUAP 2027
            <br /> desde la preparatoria
          </>
        }
        sub={
          <>
            Tu último año de prepa es <u>tu preparación para el EXANI-II.</u>
          </>
        }
        cifras={[
          ["190", "Reactivos en la BUAP"],
          ["5", "Módulos comunes"],
          ["5 h", "Tiempo máximo"],
          ["0", "Puntos menos por error"],
        ]}
      >
        <SellosGratis />
      </HeroEditorial>

      <section className="ed-papel">
        <div className="wrap">
          <Encabezado
            ceja="Los cinco módulos comunes"
            titulo={
              <>
                Lo que presentan <span className="ed-acento">todos.</span>
              </>
            }
          >
            <p className="ed-intro">
              Sin importar la carrera, el EXANI-II de la BUAP empieza con estos cinco módulos. Suman {TOTAL_COMUNES} de las 190 preguntas, así que son lo
              primero que conviene estudiar desde la prepa.
            </p>
          </Encabezado>
          <ol className="ed-tarjetas">
            {COMUNES_BUAP.map(([slug, nombre, n], i) => (
              <li key={slug}>
                <span className="ed-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>
                  <Link href={`/areas/${slug}`}>{nombre.replace(/ \(.*\)$/, "")}</Link>
                </h3>
                <p>
                  {n} reactivos. {QUE_MIDE[slug]}
                </p>
              </li>
            ))}
          </ol>
          <p className="ed-letra-chica">
            Todas las preguntas son de tres opciones y una sola correcta. Estructura según{" "}
            <a href={FUENTE_BUAP} target="_blank" rel="noopener noreferrer">
              la página del CENEVAL para la BUAP
            </a>
            . Practícala en la <Link href="/guia-interactiva-exani-ii">guía interactiva del EXANI-II</Link>.
          </p>
        </div>
      </section>

      <section className="ed-papel ed-borde-arriba">
        <div className="wrap">
          <Encabezado
            ceja="Tu área de estudio"
            titulo={
              <>
                Dos módulos más, <span className="ed-acento">según tu carrera.</span>
              </>
            }
          >
            <p className="ed-intro">
              Cada carrera pertenece a una de cuatro áreas de conocimiento. El área decide un módulo general y un módulo propio, de 24 reactivos cada uno.
              Medicina tiene su propia evaluación en dos etapas.
            </p>
          </Encabezado>
          <div className="gi-tabla-envoltura">
            <table className="gi-tabla">
              <thead>
                <tr>
                  <th scope="col">Área de conocimiento</th>
                  <th scope="col">Módulo general (24)</th>
                  <th scope="col">Módulo de área (24)</th>
                </tr>
              </thead>
              <tbody>
                {ESTRUCTURAS_BUAP.map((e) => (
                  <tr key={e.area}>
                    <th scope="row">{e.area}</th>
                    <td>
                      <Link href={`/areas/${e.general}`}>{areaPorSlug(e.general)?.nombre ?? e.general}</Link>
                    </td>
                    <td>
                      <Link href={`/areas/${e.modulo}`}>{areaPorSlug(e.modulo)?.nombre ?? e.modulo}</Link>
                    </td>
                  </tr>
                ))}
                <tr>
                  <th scope="row">Medicina</th>
                  <td colSpan={2}>
                    <Link href="/areas/premedicina">Premedicina</Link> (48) y{" "}
                    <Link href="/areas/razonamiento-clinico-avanzado">Razonamiento clínico avanzado</Link> (20), más los cinco comunes:{" "}
                    <Link href="/carreras/medicina">210 en total</Link>.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="ed-letra-chica">
            ¿No sabes en qué área queda tu carrera? Búscala en <Link href="/carreras">carreras por área</Link>. Temarios y bibliografía de cada módulo en{" "}
            <Link href="/areas">áreas del examen</Link>.
          </p>
        </div>
      </section>

      <section className="ed-oscuro">
        <div className="wrap">
          <Encabezado
            ceja="Plan para tu último año"
            titulo={
              <>
                Cinco pasos <span className="ed-acento">desde la prepa.</span>
              </>
            }
          />
          <ol className="ed-pasos">
            {PLAN.map(([b, t], i) => (
              <li key={b}>
                <span className="ed-num">{String(i + 1).padStart(2, "0")}</span>
                <p>
                  <b>{b}</b> {t}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ed-papel">
        <div className="wrap">
          <Encabezado
            ceja="Ojo"
            titulo={
              <>
                ¿Buscas entrar <span className="ed-acento">a una prepa</span> BUAP?
              </>
            }
          >
            <p className="ed-intro">
              Esta página es para quien ya está en la prepa y va a la licenciatura. Para entrar a una preparatoria o bachillerato de la BUAP se presenta otro
              examen, el de nivel medio superior (en 2026 se llamó EXANI-I-BUAP, según una{" "}
              <a href={NOTA_PREPA_2026} target="_blank" rel="noopener noreferrer">
                nota sobre la convocatoria 2026
              </a>
              ). Para ese caso, ve a la <Link href="/prepa">ruta de prepa</Link>.
            </p>
          </Encabezado>
        </div>
      </section>

      <section className="ed-papel ed-borde-arriba">
        <div className="wrap ed-faq">
          <Encabezado ceja="Dudas" titulo={<>Examen BUAP 2027 desde la preparatoria</>} />
          {PREGUNTAS.map(({ p, r }) => (
            <details key={p}>
              <summary>
                <span>{p}</span>
                <Plus size={20} strokeWidth={1.5} aria-hidden />
              </summary>
              <div className="ed-faq-respuesta">{r}</div>
            </details>
          ))}
        </div>
      </section>

      <section className="ed-cierre">
        <div className="wrap">
          <span className="ed-ojo">Siguiente paso</span>
          <h2 className="ed-h2">
            Empieza antes de que <span className="ed-acento">salga la convocatoria.</span>
          </h2>
          <p className="ed-intro">Quince preguntas (18 si vas por Medicina), veinte minutos y sin registrarte.</p>
          <div className="fila" style={{ justifyContent: "center" }}>
            <Link className="ed-boton" href="/mini">
              Hacer el mini diagnóstico
            </Link>
            <Link className="ed-boton sec" href="/guia">
              Leer la guía del examen
            </Link>
          </div>
          <p className="ed-letra-chica">
            Estudiar es Clave no tiene relación con el CENEVAL ni con la BUAP. Nuestras preguntas son originales.
          </p>
        </div>
      </section>
    </div>
  );
}
