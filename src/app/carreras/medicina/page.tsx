import type { Metadata } from "next";
import { jsonLd, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";
import Link from "next/link";
import { Enunciado, Explicacion, Formula } from "@/components/formula";
import { muestrasPublicas } from "@/lib/consultas";
import { COMUNES_BUAP, FUENTE_BUAP, areaPorSlug } from "@/lib/areas-exani";
import { PreguntaInteractiva } from "@/components/pregunta-interactiva";
import { Brain, Calculator, HeartPulse, ShieldCheck } from "lucide-react";
import { Encabezado, HeroEditorial } from "@/components/estilos/editorial";
import { BandaGratis, BarraReparto, MigasOscuras, PreguntasEditorial, RejillaIconos, SellosGratis, type Parte } from "@/components/estilos/piezas";
import { acentoDe } from "@/components/ilustracion-area";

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

/** Reparto de las preguntas de Medicina: Premedicina, Razonamiento clínico y las áreas comunes. */
const REPARTO: Parte[] = [
  { nombre: "Premedicina", n: PREMEDICINA?.reactivos ?? 48, color: "#F4B8D9", href: "/areas/premedicina", nota: PREMEDICINA?.subareas.map((s) => `${s.nombre} ${s.reactivos}`).join(" · ") },
  {
    nombre: "Razonamiento clínico avanzado",
    n: CLINICO?.reactivos ?? 20,
    color: "#E9D8EF",
    href: "/areas/razonamiento-clinico-avanzado",
    nota: CLINICO?.subareas.map((s) => `${s.nombre} ${s.reactivos}`).join(" · "),
  },
  ...COMUNES_BUAP.map(([slug, nombre, n]) => ({
    nombre: nombre.replace(/ \(.*\)$/, ""),
    n,
    color: slug === "ingles" ? "#a9b6bc" : acentoDe(slug),
    href: `/areas/${slug}`,
    nota: slug === "ingles" ? "Diagnóstico: no suma a tu puntaje" : undefined,
  })),
];

const ICONOS_CONSEJO = [HeartPulse, Calculator, ShieldCheck, Brain];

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
  const consejos = [...(PREMEDICINA?.consejo.slice(0, 1) ?? []), ...(CLINICO?.consejo ?? [])];
  return (
    <div className="editorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Áreas generales", "/carreras"], ["Ciencias Naturales y de Salud", "/carreras/ciencias-naturales-y-de-salud"], ["Medicina", "/carreras/medicina"]])) }}
      />
      <HeroEditorial
        arriba={<MigasOscuras ruta={[["Áreas generales", "/carreras"], ["Ciencias Naturales y de Salud", "/carreras/ciencias-naturales-y-de-salud"], ["Medicina"]]} />}
        ceja="Medicina · EXANI-II y EIPM"
        fondo={{ src: "/imagenes/temarios-ccu.webp", ancho: 1174, alto: 719 }}
        titulo={
          <>
            Examen de admisión BUAP <br />
            para Medicina
          </>
        }
        sub={
          <>
            Dos etapas y <u>{TOTAL} preguntas</u>
          </>
        }
        cifras={[
          [String(TOTAL), "Preguntas en total"],
          [String(PREMEDICINA?.reactivos ?? 48), "De Premedicina"],
          [String(CLINICO?.reactivos ?? 20), "De razonamiento clínico"],
          ["0", "Puntos menos por error"],
        ]}
      >
        <SellosGratis />
      </HeroEditorial>

      <section className="ed-papel">
        <div className="wrap">
          <p className="ed-intro ed-angosto" style={{ marginTop: 0, marginBottom: 48, textAlign: "center", fontSize: 19 }}>
            En la BUAP, Medicina tiene su propia evaluación en dos etapas: primero <Link href="/areas/premedicina">Premedicina</Link> (48 reactivos) y{" "}
            <Link href="/areas/razonamiento-clinico-avanzado">Razonamiento clínico avanzado</Link> (20); después las áreas que presentan todos, incluida{" "}
            <Link href="/areas/habilidades-blandas">Habilidades blandas</Link>. En total son 210.
          </p>
          <BandaGratis
            titulo="18 preguntas de Medicina, gratis"
            texto="El mini diagnóstico de Medicina trae preguntas de Premedicina, Razonamiento clínico y las áreas comunes. Al terminar ves tus 3 prioridades. No pedimos correo ni tarjeta."
            hrefMini="/mini?area=medicina"
          />
        </div>
      </section>

      <section className="ed-oscuro" aria-labelledby="estructura">
        <div className="wrap">
          <Encabezado
            ceja="Estructura"
            titulo={
              <span id="estructura">
                Cómo se reparten <span className="ed-acento">las {TOTAL} preguntas</span>
              </span>
            }
          />
          <BarraReparto partes={REPARTO} etiqueta={`Reparto de las ${TOTAL} preguntas del examen de Medicina BUAP`} />
          <p className="ed-letra-chica">
            Fuentes: <a href={FUENTE_BUAP}>estructura del EXANI-II para la BUAP, CENEVAL</a>
            {CLINICO?.fuente?.url && (
              <>
                {" "}
                y el <a href={CLINICO.fuente.url}>{CLINICO.fuente.titulo}</a>
              </>
            )}
            . Vale lo que diga la convocatoria de tu año.
          </p>
        </div>
      </section>

      <section className="ed-papel" aria-labelledby="estudiar">
        <div className="wrap">
          <Encabezado
            ceja="Plan"
            titulo={
              <span id="estudiar">
                Por dónde empezar <span className="ed-acento">a estudiar</span>
              </span>
            }
          >
            <p className="ed-intro">
              El temario completo, con bibliografía, está en <Link href="/areas/premedicina">Premedicina</Link> y{" "}
              <Link href="/areas/razonamiento-clinico-avanzado">Razonamiento clínico avanzado</Link>. Las fechas del proceso están en{" "}
              <Link href="/examen-admision-buap-2027">examen de admisión BUAP 2027</Link>.
            </p>
          </Encabezado>
          <RejillaIconos fichas={consejos.map((c, i) => ({ icono: ICONOS_CONSEJO[i] ?? Brain, titulo: c }))} />
        </div>
      </section>

      <section className="ed-papel ed-borde-arriba" aria-labelledby="resueltas">
        <div className="wrap ed-angosto">
          <Encabezado
            ceja="Pruébate"
            titulo={
              <span id="resueltas">
                Preguntas <span className="ed-acento">resueltas</span>
              </span>
            }
          >
            <p className="ed-intro">Elige una opción y ve por qué es correcta o no. Son preguntas originales con el formato del examen.</p>
          </Encabezado>
          {muestras.length === 0 ? (
            <div className="gi-preguntas pila">
              {PREMEDICINA && <PreguntaInteractiva area="Premedicina" muestra={PREMEDICINA.muestra} />}
              {CLINICO && <PreguntaInteractiva area="Razonamiento clínico avanzado" muestra={CLINICO.muestra} />}
            </div>
          ) : (
            <div className="pila">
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
                        {!o.correcta && o.argumentacion && (
                          <span className="small">
                            {" "}
                            · <Formula texto={o.argumentacion} />
                          </span>
                        )}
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
            </div>
          )}
        </div>
      </section>

      <PreguntasEditorial preguntas={PREGUNTAS} />

      <section className="ed-cierre">
        <div className="wrap">
          <span className="ed-ojo">Siguiente paso</span>
          <h2 className="ed-h2">
            Mide cómo vas <span className="ed-acento">para Medicina.</span>
          </h2>
          <SellosGratis />
          <div className="fila" style={{ justifyContent: "center" }}>
            <Link className="ed-boton" href="/mini?area=medicina">
              Hacer 18 preguntas sin registrarme
            </Link>
            <Link className="ed-boton sec" href="/diagnostico?area=medicina">
              Crear cuenta y hacer el diagnóstico
            </Link>
          </div>
          <p className="ed-letra-chica">Estudiar es Clave no tiene relación con el CENEVAL ni con la BUAP. Nuestras preguntas son originales.</p>
        </div>
      </section>
    </div>
  );
}
