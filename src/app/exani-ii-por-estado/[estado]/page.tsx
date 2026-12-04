import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AREAS } from "@/lib/areas-exani";
import { ESTADOS, estadoPorSlug, OTRO_EXAMEN, siglasDe } from "@/lib/estados";
import { elQueQuepa, jsonLd, LARGO_DESCRIPCION, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";
import { Ban, GraduationCap } from "lucide-react";
import { Encabezado, HeroEditorial } from "@/components/estilos/editorial";
<<<<<<< HEAD
import { fotoDe } from "@/lib/fotos-estados";
import { BandaGratis, BarraReparto, FotoConCredito, MigasOscuras, PreguntasEditorial, RejillaIconos, SellosGratis, TarjetasModulo, type Parte } from "@/components/estilos/piezas";
=======
import { BandaGratis, BarraReparto, MigasOscuras, PreguntasEditorial, RejillaIconos, SellosGratis, TarjetasModulo, type Parte } from "@/components/estilos/piezas";
>>>>>>> f807aa8e8d803b8f54831ffa38d0b8916829daf8
import { IconoArea } from "@/components/area-exani";
import { acentoDe } from "@/components/ilustracion-area";

export const dynamicParams = false;

export function generateStaticParams() {
  return ESTADOS.map((e) => ({ estado: e.slug }));
}

type Params = { params: Promise<{ estado: string }> };

const ESPECIFICOS = AREAS.filter((a) => a.tipo === "especifico");

/** Estructura general de la guía del CENEVAL: tres áreas que cuentan, Inglés y los módulos de la carrera. */
const REPARTO_GENERAL: Parte[] = [
  { nombre: "Comprensión lectora", n: 30, color: acentoDe("comprension-lectora"), href: "/areas/comprension-lectora" },
  { nombre: "Redacción indirecta", n: 30, color: acentoDe("redaccion-indirecta"), href: "/areas/redaccion-indirecta" },
  { nombre: "Pensamiento matemático", n: 30, color: acentoDe("pensamiento-matematico"), href: "/areas/pensamiento-matematico" },
  { nombre: "Inglés", n: 30, color: "#a9b6bc", href: "/areas/ingles", nota: "Diagnóstico: no suma a tu puntaje" },
  { nombre: "Módulos de tu carrera", n: 48, color: "#00c5f4", nota: "Por lo general dos de 24, o Premedicina (48) sola" },
];

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const e = estadoPorSlug((await params).estado);
  if (!e) return {};
  const siglas = siglasDe(e);
  return metaPagina({
    titulo: elQueQuepa([`EXANI-II en ${e.nombre}: ${siglas} y cómo prepararte`, `EXANI-II en ${e.nombre}: ${siglas}`], 65),
    descripcion: elQueQuepa(
      [
        `Qué universidades de ${e.nombre} piden el EXANI-II (${siglas}), qué evalúa el examen, qué módulos puede pedir y dónde practicar preguntas gratis.`,
        `Qué universidades de ${e.nombre} piden el EXANI-II (${siglas}), qué evalúa y dónde practicar gratis.`,
      ],
      LARGO_DESCRIPCION,
    ),
    ruta: `/exani-ii-por-estado/${e.slug}`,
  });
}

export default async function PaginaEstado({ params }: Params) {
  const e = estadoPorSlug((await params).estado);
  if (!e) notFound();
  const u = e.universidades[0];
  const otras = OTRO_EXAMEN.filter((o) => o.estado === e.nombre);
  const esPuebla = e.slug === "puebla";
  const preguntas = [
    {
      p: `¿Qué universidades piden el EXANI-II en ${e.nombre}?`,
      r: `${e.universidades.map((x) => `La ${x.nombre} (${x.siglas})`).join(" y ")} lo ${e.universidades.length > 1 ? "piden" : "pide"} para entrar a licenciatura, según su convocatoria más reciente.${otras.length ? ` La ${otras.map((o) => o.siglas).join(" y la ")} usa otro examen.` : ""}`,
    },
    {
      p: `¿Qué viene en el EXANI-II de la ${u.siglas}?`,
      r: esPuebla
        ? "La BUAP aplica una versión propia: 190 preguntas, con las áreas comunes, Habilidades blandas y dos módulos según el área de tu carrera. Medicina tiene 210."
        : "Todos presentan Comprensión lectora, Redacción indirecta y Pensamiento matemático (30 preguntas cada una) e Inglés, que es diagnóstico. Después vienen los módulos que la universidad elige según tu carrera: por lo general dos módulos específicos de 24 preguntas, o Premedicina, de 48, que va sola.",
    },
    {
      p: `¿Cuándo es el examen de la ${u.siglas}?`,
      r: `Lo dice la convocatoria de la ${u.siglas}, que se publica en su sitio oficial. Las fechas cambian cada año, así que revísala antes de pagar o registrarte.`,
    },
  ];
  const foto = fotoDe(e.slug);
  return (
    <div className="editorial">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["EXANI-II por estado", "/exani-ii-por-estado"], [e.nombre, `/exani-ii-por-estado/${e.slug}`]])) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(preguntas)) }} />
      <HeroEditorial
        arriba={<MigasOscuras ruta={[["EXANI-II por estado", "/exani-ii-por-estado"], [e.nombre]]} />}
        ceja={`Admisión a licenciatura · ${siglasDe(e)}`}
<<<<<<< HEAD
        fondo={foto ?? { src: "/imagenes/guia-buap.webp", ancho: 1600, alto: 1067 }}
=======
        fondo={{ src: "/imagenes/guia-buap.webp", ancho: 1600, alto: 1067 }}
>>>>>>> f807aa8e8d803b8f54831ffa38d0b8916829daf8
        titulo={<>EXANI-II en {e.nombre}</>}
        sub={
          <>
            Quién lo pide y <u>cómo practicarlo</u>
          </>
        }
        cifras={[
          [String(e.universidades.length), e.universidades.length === 1 ? "Universidad que lo pide" : "Universidades que lo piden"],
          ["3", "Áreas comunes que cuentan"],
          ["30", "Preguntas por área común"],
          ["24", "Preguntas por módulo"],
        ]}
      >
        <SellosGratis />
      </HeroEditorial>

      <section className="ed-papel" aria-labelledby="universidades">
        <div className="wrap">
          <Encabezado
            ceja={e.nombre}
            titulo={
              <span id="universidades">
                Dónde piden el EXANI-II <span className="ed-acento">en {e.nombre}</span>
              </span>
            }
          >
            <p className="ed-intro">
              En {e.nombre}, {e.universidades.length > 1 ? "estas universidades públicas piden" : `la ${u.nombre} pide`} el EXANI-II del CENEVAL para
              entrar a licenciatura. Aquí ves qué evalúa el examen y cómo practicarlo.
            </p>
          </Encabezado>
<<<<<<< HEAD
          {foto && <FotoConCredito foto={foto} />}
=======
>>>>>>> f807aa8e8d803b8f54831ffa38d0b8916829daf8
          <RejillaIconos
            fichas={[
              ...e.universidades.map((x) => ({
                icono: GraduationCap,
                titulo: `${x.nombre} (${x.siglas})`,
                texto: (
                  <>
                    {x.nota ? `${x.nota} ` : "Pide el EXANI-II para licenciatura. "}
                    <a href={x.sitio}>Sitio oficial</a> · <a href={x.fuente}>Fuente</a>
                  </>
                ),
              })),
              ...otras.map((o) => ({
                icono: Ban,
                titulo: `${o.siglas}: otro examen`,
                texto: (
                  <>
                    La {o.siglas} no pide el EXANI-II: usa <a href={o.fuente}>{o.examen}</a>.
                  </>
                ),
              })),
            ]}
          />
          {esPuebla && (
            <p className="ed-letra-chica">
              Para la BUAP tenemos páginas aparte: <Link href="/examen-admision-buap-2027">examen de admisión BUAP 2027</Link>,{" "}
              <Link href="/convocatoria-buap-2027">pasos de la convocatoria</Link> y <Link href="/carreras">carreras por área</Link>.
            </p>
          )}
        </div>
      </section>

      <section className="ed-oscuro" aria-labelledby="que-evalua">
        <div className="wrap">
          <Encabezado
            ceja="El examen"
            titulo={
              <span id="que-evalua">
                Qué evalúa <span className="ed-acento">el EXANI-II</span>
              </span>
            }
          >
            <p className="ed-intro">
              Según la guía del CENEVAL de 2025, todos presentan tres áreas que cuentan para el puntaje, de 30 preguntas cada una, e Inglés, que es
              diagnóstico y no suma. Además vienen los módulos de tu carrera; cuáles te tocan lo dice la convocatoria de la {u.siglas}.
            </p>
          </Encabezado>
          <BarraReparto partes={REPARTO_GENERAL} etiqueta="Estructura general del EXANI-II según la guía del CENEVAL" sinTotal />
          {esPuebla && (
            <p className="ed-letra-chica">
              La BUAP aplica una versión propia de 190 preguntas: <Link href="/examen-admision-buap-2027">así se reparte</Link>.
            </p>
          )}
        </div>
      </section>

      <section className="ed-papel" aria-labelledby="modulos">
        <div className="wrap">
          <Encabezado
            ceja="Módulos de tu carrera"
            titulo={
              <span id="modulos">
                Los {ESPECIFICOS.length} módulos <span className="ed-acento">específicos</span>
              </span>
            }
          >
            <p className="ed-intro">Tu universidad elige cuáles presentas según tu carrera. Toca uno para ver su temario, la bibliografía que recomienda el CENEVAL y una pregunta resuelta.</p>
          </Encabezado>
          <TarjetasModulo
            modulos={ESPECIFICOS.map((a) => ({
              href: `/areas/${a.slug}`,
              icono: <IconoArea nombre={a.icono} size={24} color={acentoDe(a.slug)} />,
              nombre: a.nombre,
              detalle: `${a.reactivos} preguntas · ${a.subareas.length} ${a.subareas.length === 1 ? "subárea" : "subáreas"}`,
              acento: acentoDe(a.slug),
            }))}
          />
        </div>
      </section>

      <section className="ed-papel ed-borde-arriba" aria-labelledby="practicar">
        <div className="wrap">
          <h2 className="sr-only" id="practicar">
            Cómo practicar
          </h2>
          <BandaGratis
            titulo="Practica las áreas comunes gratis"
            texto="Estudiar es Clave nació para el EXANI-II de la BUAP y tiene las áreas comunes y los módulos de la guía general del CENEVAL. El mini diagnóstico sigue la estructura de la BUAP, pero sus preguntas de las áreas comunes te sirven igual. Sin correo ni tarjeta."
          />
        </div>
      </section>

      <PreguntasEditorial preguntas={preguntas} id="preguntas-t" />

      <section className="ed-cierre">
        <div className="wrap">
          <span className="ed-ojo">Siguiente paso</span>
          <h2 className="ed-h2">
            Empieza por lo que <span className="ed-acento">viene en todos.</span>
          </h2>
          <SellosGratis />
          <div className="fila" style={{ justifyContent: "center" }}>
            <Link className="ed-boton" href="/mini">
              Hacer el mini diagnóstico
            </Link>
            <Link className="ed-boton sec" href="/exani-ii-por-estado">
              Ver otros estados
            </Link>
          </div>
          <p className="ed-letra-chica">
            Fuente{e.universidades.length > 1 ? "s" : ""}:{" "}
            {e.universidades.map((x, i) => (
              <span key={x.siglas}>
                {i > 0 && ", "}
                <a href={x.fuente}>convocatoria o resumen de admisión de la {x.siglas}</a>
              </span>
            ))}
            , revisado en diciembre de 2026. Una universidad puede cambiar de examen de un año a otro, así que confírmalo en su convocatoria. Estudiar es
            Clave no tiene relación con el CENEVAL ni con la {u.siglas}.
          </p>
        </div>
      </section>
    </div>
  );
}
