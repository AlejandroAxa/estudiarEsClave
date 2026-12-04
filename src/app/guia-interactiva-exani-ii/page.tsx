import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { jsonLd, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";
import { areaPorSlug, FUENTE_BUAP } from "@/lib/areas-exani";
import { Encabezado, HeroEditorial } from "@/components/estilos/editorial";
import { SellosGratis } from "@/components/estilos/piezas";
import { PreguntaInteractiva } from "@/components/pregunta-interactiva";

/**
 * Página para quien busca «guía interactiva EXANI-II», «guía interactiva
 * CENEVAL» o «CENEVAL guía». Explica qué publica el CENEVAL (con liga a su
 * sitio), deja practicar aquí mismo con preguntas originales y lleva al mini
 * diagnóstico. No se presenta como material oficial.
 */
export const metadata: Metadata = metaPagina({
  titulo: "Guía interactiva EXANI-II 2027 para la BUAP: practica gratis",
  descripcion:
    "Guía interactiva del EXANI-II para la BUAP: contesta preguntas tipo examen y ve por qué cada opción es correcta o no. Diagnóstico gratis en 20 minutos.",
  ruta: "/guia-interactiva-exani-ii",
});

const PRACTICA = [
  ["comprension-lectora", "Comprensión lectora"],
  ["redaccion-indirecta", "Redacción indirecta"],
  ["pensamiento-matematico", "Pensamiento matemático"],
] as const;

const COMPARA: [string, string, string][] = [
  ["Quién la hace", "El CENEVAL, que elabora y aplica el EXANI-II", "Estudiar es Clave, un simulador independiente"],
  ["Qué trae", "Estructura del examen, temario, reglas del día y algunos ejemplos", "Preguntas originales de práctica con el porqué de cada opción"],
  ["Cómo se usa", "Se lee (PDF)", "Se contesta: eliges, te corrige y te explica"],
  ["Para la BUAP", "Página del EXANI-II para la BUAP en el sitio del CENEVAL", "Áreas, módulos y número de reactivos de la BUAP ya acomodados"],
  ["Costo", "Gratis", "Diagnóstico y 15 preguntas al día gratis; planes desde $299"],
];

const PREGUNTAS: { p: string; r: React.ReactNode }[] = [
  {
    p: "¿Qué es la guía interactiva del EXANI-II?",
    r: "Es una forma de estudiar la guía del examen contestando preguntas en lugar de solo leerla. Aquí eliges una opción, te dice si es correcta y te explica por qué cada una de las tres opciones es buena o no, con el mismo formato del EXANI-II del CENEVAL.",
  },
  {
    p: "¿Dónde está la guía oficial del CENEVAL para el EXANI-II?",
    r: (
      <>
        El CENEVAL publica gratis la Guía para el sustentante del EXANI-II y una página con la estructura del examen para la BUAP. Consúltala en{" "}
        <a href={FUENTE_BUAP} target="_blank" rel="noopener noreferrer">
          el sitio del CENEVAL
        </a>
        . Nosotros no la reproducimos: nuestras preguntas son originales.
      </>
    ),
  },
  {
    p: "¿Esta guía interactiva es del CENEVAL?",
    r: "No. Estudiar es Clave es un simulador independiente: no está afiliado al CENEVAL ni a la BUAP. Las preguntas son nuestras, pero siguen la estructura y el temario que publica el CENEVAL.",
  },
  {
    p: "¿Cuántas preguntas tiene el EXANI-II del CENEVAL en la BUAP?",
    r: "En la BUAP son 190 reactivos de tres opciones, con hasta 5 horas. Equivocarte no resta puntos. Medicina va aparte, en dos etapas.",
  },
  {
    p: "¿Las preguntas son las del examen real?",
    r: "No. Ningún sitio tiene las preguntas reales del CENEVAL. Las nuestras son originales, revisadas por docentes y hechas con el mismo formato y los mismos temas del examen.",
  },
  {
    p: "¿Cómo uso la guía interactiva para estudiar?",
    r: "Haz primero el mini diagnóstico (20 minutos, sin cuenta). Te dice tus 3 prioridades; después practica diez preguntas al día de esos temas y haz un simulacro completo unas semanas antes del examen.",
  },
];

export default function GuiaInteractiva() {
  return (
    <div className="editorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            ldMigas([
              ["Inicio", "/"],
              ["Guía del examen", "/guia"],
              ["Guía interactiva EXANI-II", "/guia-interactiva-exani-ii"],
            ]),
          ),
        }}
      />
      <HeroEditorial
        ceja="EXANI-II del CENEVAL · BUAP"
        titulo={
          <>
            Guía interactiva
            <br /> del EXANI-II
          </>
        }
        sub={
          <>
            La guía del CENEVAL se lee. <u>Esta se contesta.</u>
          </>
        }
        cifras={[
          ["190", "Reactivos en la BUAP"],
          ["3", "Opciones por pregunta"],
          ["20 min", "Mini diagnóstico gratis"],
          ["0", "Puntos menos por error"],
        ]}
      >
        <SellosGratis />
      </HeroEditorial>

      <section className="ed-papel">
        <div className="wrap">
          <Encabezado
            ceja="Pruébala aquí"
            titulo={
              <>
                Tres preguntas, <span className="ed-acento">una por área</span> común.
              </>
            }
          >
            <p className="ed-intro">
              Mismo formato que el EXANI-II del CENEVAL: tres opciones y una sola correcta. Elige y te decimos por qué cada opción es buena o no.
            </p>
          </Encabezado>
          <div className="gi-preguntas">
            {PRACTICA.map(([slug, nombre]) => {
              const a = areaPorSlug(slug);
              return a ? <PreguntaInteractiva key={slug} area={`Pregunta original · ${nombre}`} muestra={a.muestra} /> : null;
            })}
          </div>
          <div className="fila" style={{ justifyContent: "center", marginTop: 32 }}>
            <Link className="ed-boton" href="/mini">
              Seguir con el mini diagnóstico
            </Link>
            <Link className="ed-boton sec" href="/areas">
              Ver una pregunta de cada área
            </Link>
          </div>
        </div>
      </section>

      <section className="ed-papel ed-borde-arriba">
        <div className="wrap">
          <Encabezado
            ceja="Guía del CENEVAL y guía interactiva"
            titulo={
              <>
                Úsalas <span className="ed-acento">juntas.</span>
              </>
            }
          >
            <p className="ed-intro">
              La guía oficial te dice qué viene. La interactiva te deja practicarlo y te muestra dónde se te van los puntos.
            </p>
          </Encabezado>
          <div className="gi-tabla-envoltura">
            <table className="gi-tabla">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">Guía del sustentante (CENEVAL)</th>
                  <th scope="col">Guía interactiva (Estudiar es Clave)</th>
                </tr>
              </thead>
              <tbody>
                {COMPARA.map(([a, b, c]) => (
                  <tr key={a}>
                    <th scope="row">{a}</th>
                    <td>{b}</td>
                    <td>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ed-letra-chica" style={{ textAlign: "center" }}>
            Consulta la guía y la estructura oficial en{" "}
            <a href={FUENTE_BUAP} target="_blank" rel="noopener noreferrer">
              el sitio del CENEVAL
            </a>
            . Nuestro resumen está en la <Link href="/guia">guía del examen</Link>.
          </p>
        </div>
      </section>

      <section className="ed-papel ed-borde-arriba">
        <div className="wrap ed-faq">
          <Encabezado ceja="Dudas" titulo={<>Guía interactiva y guía del CENEVAL</>} />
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
            Saber qué estudiar <span className="ed-acento">primero.</span>
          </h2>
          <p className="ed-intro">Quince preguntas (18 si vas por Medicina), veinte minutos y sin registrarte.</p>
          <div className="fila" style={{ justifyContent: "center" }}>
            <Link className="ed-boton" href="/mini">
              Hacer el mini diagnóstico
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
