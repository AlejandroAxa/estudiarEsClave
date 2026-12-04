import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AREAS } from "@/lib/areas-exani";
import { ESTADOS, estadoPorSlug, OTRO_EXAMEN, siglasDe } from "@/lib/estados";
import { elQueQuepa, jsonLd, LARGO_DESCRIPCION, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return ESTADOS.map((e) => ({ estado: e.slug }));
}

type Params = { params: Promise<{ estado: string }> };

const ESPECIFICOS = AREAS.filter((a) => a.tipo === "especifico");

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
  return (
    <div className="wrap band pila angosto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["EXANI-II por estado", "/exani-ii-por-estado"], [e.nombre, `/exani-ii-por-estado/${e.slug}`]])) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(preguntas)) }} />
      <nav className="migas migas-claras" aria-label="Ruta">
        <Link href="/exani-ii-por-estado">EXANI-II por estado</Link> <span aria-hidden>/</span> <span>{e.nombre}</span>
      </nav>
      <h1 style={{ fontSize: "clamp(32px,5vw,56px)" }}>EXANI-II en {e.nombre}</h1>
      <p className="lead">
        En {e.nombre}, {e.universidades.length > 1 ? "estas universidades públicas piden" : `la ${u.nombre} pide`} el EXANI-II del CENEVAL para
        entrar a licenciatura. Aquí ves qué evalúa el examen y cómo practicarlo.
      </p>

      <section className="pila" aria-labelledby="universidades">
        <h2 id="universidades">Dónde piden el EXANI-II en {e.nombre}</h2>
        <ul className="lista">
          {e.universidades.map((x) => (
            <li key={x.siglas}>
              <a href={x.sitio}>
                {x.nombre} ({x.siglas})
              </a>
              .{x.nota ? ` ${x.nota}` : ""}
            </li>
          ))}
        </ul>
        {otras.map((o) => (
          <p key={o.siglas}>
            La {o.siglas} no pide el EXANI-II: usa <a href={o.fuente}>{o.examen}</a>.
          </p>
        ))}
        {esPuebla && (
          <p>
            Para la BUAP tenemos páginas aparte: <Link href="/examen-admision-buap-2027">examen de admisión BUAP 2027</Link>,{" "}
            <Link href="/convocatoria-buap-2027">pasos de la convocatoria</Link> y <Link href="/carreras">carreras por área</Link>.
          </p>
        )}
      </section>

      <section className="pila" aria-labelledby="que-evalua">
        <h2 id="que-evalua">Qué evalúa el EXANI-II</h2>
        <p>
          Según la guía del CENEVAL de 2025, todos presentan tres áreas que cuentan para el puntaje, de 30 preguntas cada una:{" "}
          <Link href="/areas/comprension-lectora">Comprensión lectora</Link>, <Link href="/areas/redaccion-indirecta">Redacción indirecta</Link> y{" "}
          <Link href="/areas/pensamiento-matematico">Pensamiento matemático</Link>. También presentan <Link href="/areas/ingles">Inglés</Link>, que es
          diagnóstico y no suma.
        </p>
        <p>
          Además vienen los módulos de tu carrera, por lo general dos módulos específicos de 24 preguntas, o Premedicina, de 48, que va sola. Cuáles
          te tocan lo dice la convocatoria de la {u.siglas}. Estos son los {ESPECIFICOS.length} módulos específicos de la guía:
        </p>
        <ul className="lista">
          {ESPECIFICOS.map((a) => (
            <li key={a.slug}>
              <Link href={`/areas/${a.slug}`}>{a.nombre}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="pila" aria-labelledby="practicar">
        <h2 id="practicar">Cómo practicar</h2>
        <p>
          Estudiar es Clave nació para el EXANI-II de la BUAP, y además tiene las áreas comunes y los módulos específicos de la guía general del
          CENEVAL. En el <Link href="/areas">temario</Link> tienes cada módulo con su bibliografía y una pregunta resuelta, y en la{" "}
          <Link href="/guia-interactiva-exani-ii">guía interactiva</Link> contestas preguntas tipo examen con la explicación de cada opción. El{" "}
          <Link href="/mini">mini diagnóstico gratis</Link> sigue la estructura de la BUAP, pero sus preguntas de las áreas comunes te sirven igual.
        </p>
      </section>

      <section className="pila" aria-labelledby="preguntas-t">
        <h2 id="preguntas-t">Preguntas frecuentes</h2>
        {preguntas.map((q) => (
          <div key={q.p}>
            <h3>{q.p}</h3>
            <p>{q.r}</p>
          </div>
        ))}
      </section>

      <p className="small">
        Fuente{e.universidades.length > 1 ? "s" : ""}:{" "}
        {e.universidades.map((x, i) => (
          <span key={x.siglas}>
            {i > 0 && ", "}
            <a href={x.fuente}>convocatoria o resumen de admisión de la {x.siglas}</a>
          </span>
        ))}
        , revisado en diciembre de 2026. Una universidad puede cambiar de examen de un año a otro, así que confírmalo en su convocatoria. Estudiar es
        Clave no tiene relación con el CENEVAL ni con la {u.siglas}. Mira también{" "}
        <Link href="/exani-ii-por-estado">las universidades de otros estados</Link>.
      </p>
      <div className="fila">
        <Link className="btn" href="/mini">
          Hacer el mini diagnóstico gratis
        </Link>
        <Link className="btn sec" href="/areas">
          Ver el temario del EXANI-II
        </Link>
      </div>
    </div>
  );
}
