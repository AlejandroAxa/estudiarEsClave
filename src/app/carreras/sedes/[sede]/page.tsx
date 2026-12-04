import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FUENTE_OFERTA, FUENTE_SEDES, SEDES, carreraDeSede, sedePorSlug } from "@/lib/sedes";
import { elQueQuepa, jsonLd, LARGO_DESCRIPCION, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return SEDES.map((s) => ({ sede: s.slug }));
}

type Params = { params: Promise<{ sede: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = sedePorSlug((await params).sede);
  if (!s) return {};
  const n = s.carreras.length;
  return metaPagina({
    titulo: `Carreras BUAP en ${s.nombre} y su examen de admisión`,
    descripcion: elQueQuepa(
      [
        `${n === 1 ? "La licenciatura" : `Las ${n} licenciaturas`} de la BUAP en ${s.nombre} (Complejo Regional ${s.complejo}), qué examen de admisión presentas${n === 1 ? "" : " para cada una"} y un diagnóstico gratis.`,
        `${n === 1 ? "La licenciatura" : `Las ${n} licenciaturas`} de la BUAP en ${s.nombre}, qué examen de admisión presentas y un diagnóstico gratis.`,
      ],
      LARGO_DESCRIPCION,
    ),
    ruta: `/carreras/sedes/${s.slug}`,
  });
}

export default async function PaginaSede({ params }: Params) {
  const s = sedePorSlug((await params).sede);
  if (!s) notFound();
  const carreras = s.carreras.map(carreraDeSede);
  const vecinas = SEDES.filter((x) => x.complejo === s.complejo && x.slug !== s.slug);
  const preguntas = [
    {
      p: `¿Qué carreras tiene la BUAP en ${s.nombre}?`,
      r: `Según los registros de la BUAP, en ${s.nombre} se ofrece${carreras.length === 1 ? "" : "n"}: ${s.carreras.join(", ")}. Confírmalo en la convocatoria de tu año.`,
    },
    {
      p: `¿El examen de admisión es distinto si estudio en ${s.nombre}?`,
      r: "No. Presentas el mismo EXANI-II que en Puebla capital: las áreas comunes más el módulo general y el módulo del área de conocimiento de tu carrera. Medicina tiene además su propia evaluación.",
    },
  ];
  return (
    <div className="wrap band pila angosto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Áreas generales", "/carreras"], ["Sedes regionales", "/carreras/sedes"], [s.nombre, `/carreras/sedes/${s.slug}`]])) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(preguntas)) }} />
      <nav className="migas migas-claras" aria-label="Ruta">
        <Link href="/carreras">Áreas generales</Link> <span aria-hidden>/</span> <Link href="/carreras/sedes">Sedes regionales</Link>{" "}
        <span aria-hidden>/</span> <span>{s.nombre}</span>
      </nav>
      <h1 style={{ fontSize: "clamp(32px,5vw,56px)" }}>Carreras de la BUAP en {s.nombre}</h1>
      <p className="lead">
        {s.nombre} es sede del Complejo Regional {s.complejo} de la BUAP.{" "}
        {carreras.length === 1
          ? "Ahí se imparte una licenciatura, y abajo ves qué examen de admisión presentas para entrar."
          : `Ahí se imparten ${carreras.length} licenciaturas, y abajo ves qué examen de admisión presentas para cada una.`}
      </p>
      <section className="pila" aria-labelledby="carreras-t">
        <h2 id="carreras-t">Licenciaturas en {s.nombre}</h2>
        <ul className="lista">
          {carreras.map((c) => (
            <li key={c.nombre}>
              {c.href ? <Link href={c.href}>{c.nombre}</Link> : c.nombre}
              {c.nombre === "Medicina"
                ? ": EXANI-II con Premedicina y la evaluación propia de Medicina (EIPM)."
                : c.area
                  ? `: EXANI-II del área de ${c.area.nombre}.`
                  : ": revisa en la convocatoria qué área de conocimiento le toca."}
            </li>
          ))}
        </ul>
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
      {vecinas.length > 0 && (
        <p>
          Otras sedes del Complejo Regional {s.complejo}:{" "}
          {vecinas.map((x, i) => (
            <span key={x.slug}>
              {i > 0 && ", "}
              <Link href={`/carreras/sedes/${x.slug}`}>{x.nombre}</Link>
            </span>
          ))}
          . También puedes ver <Link href="/carreras/sedes">todas las sedes regionales</Link>.
        </p>
      )}
      <p className="small">
        Fuentes: <a href={FUENTE_SEDES}>resumen de matrícula 2023-2024 de la BUAP</a> y la <a href={FUENTE_OFERTA}>oferta educativa de la BUAP</a>{" "}
        (consultada en diciembre de 2026). Una sede puede abrir o cerrar carreras de un año a otro, así que confírmalo en la convocatoria.
      </p>
      <div className="fila">
        <Link className="btn" href="/mini">
          Hacer el mini diagnóstico gratis
        </Link>
        <Link className="btn sec" href="/guia">
          Ver la guía del examen
        </Link>
      </div>
    </div>
  );
}
