import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FUENTE_OFERTA, FUENTE_SEDES, SEDES, carreraDeSede, sedePorSlug } from "@/lib/sedes";
import { elQueQuepa, jsonLd, LARGO_DESCRIPCION, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";
import { MapPin, Stethoscope } from "lucide-react";
import { Encabezado, HeroEditorial } from "@/components/estilos/editorial";
import { BandaGratis, MigasOscuras, PreguntasEditorial, SellosGratis } from "@/components/estilos/piezas";
import { IconoArea } from "@/components/area-exani";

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
  const delComplejo = SEDES.filter((x) => x.complejo === s.complejo && x.slug !== s.slug);
  const vecinas = delComplejo.length > 0 ? delComplejo : SEDES.filter((x) => x.slug !== s.slug);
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
  const areas = new Set(carreras.map((c) => c.area?.slug).filter(Boolean)).size;
  return (
    <div className="editorial">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Áreas generales", "/carreras"], ["Sedes regionales", "/carreras/sedes"], [s.nombre, `/carreras/sedes/${s.slug}`]])) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(preguntas)) }} />
      <HeroEditorial
        arriba={<MigasOscuras ruta={[["Áreas generales", "/carreras"], ["Sedes regionales", "/carreras/sedes"], [s.nombre]]} />}
        ceja={`Complejo Regional ${s.complejo}`}
        fondo={{ src: "/imagenes/campus-multiaulas.webp", ancho: 2400, alto: 1600 }}
        titulo={<>Carreras de la BUAP en {s.nombre}</>}
        sub={
          <>
            {carreras.length === 1 ? "Una licenciatura" : `${carreras.length} licenciaturas`} y <u>el examen de cada una</u>
          </>
        }
        cifras={[
          [String(carreras.length), carreras.length === 1 ? "Licenciatura" : "Licenciaturas"],
          [String(Math.max(areas, 1)), areas === 1 ? "Área de examen" : "Áreas de examen"],
          ["190", "Preguntas del EXANI-II"],
          ["20 min", "Mini diagnóstico gratis"],
        ]}
      >
        <SellosGratis />
      </HeroEditorial>

      <section className="ed-papel" aria-labelledby="carreras-t">
        <div className="wrap">
          <Encabezado
            ceja={`${s.nombre}, Puebla`}
            titulo={
              <span id="carreras-t">
                Licenciaturas <span className="ed-acento">en {s.nombre}</span>
              </span>
            }
          >
            <p className="ed-intro">
              {s.nombre} es sede del Complejo Regional {s.complejo} de la BUAP.{" "}
              {carreras.length === 1
                ? "Ahí se imparte una licenciatura. Tócala para ver su examen de admisión."
                : `Ahí se imparten ${carreras.length} licenciaturas. Cada tarjeta dice qué examen presentas; tócala para ver el detalle.`}
            </p>
          </Encabezado>
          <ul className="ed-carreras">
            {carreras.map((c) => {
              const medicina = c.nombre === "Medicina";
              const detalle = medicina
                ? "EXANI-II con Premedicina y la evaluación propia de Medicina (EIPM)"
                : c.area
                  ? `EXANI-II del área de ${c.area.nombre}`
                  : "Revisa en la convocatoria qué área de conocimiento le toca";
              const contenido = (
                <>
                  <span className="ed-carreras-icono" aria-hidden>
                    {medicina ? <Stethoscope size={22} color="#F4B8D9" /> : <IconoArea nombre={c.area?.icono ?? "BookOpen"} size={22} color={c.area?.acento ?? "#6fd3f2"} />}
                  </span>
                  <span>
                    <b>{c.nombre}</b>
                    <small>{detalle}</small>
                  </span>
                </>
              );
              return (
                <li key={c.nombre} style={{ "--acento": medicina ? "#F4B8D9" : (c.area?.acento ?? "#6fd3f2") } as React.CSSProperties}>
                  {c.href ? <Link href={medicina ? "/carreras/medicina" : c.href}>{contenido}</Link> : <div className="ed-carrera">{contenido}</div>}
                </li>
              );
            })}
          </ul>
          <p className="ed-letra-chica">
            Fuentes: <a href={FUENTE_SEDES}>resumen de matrícula 2023-2024 de la BUAP</a> y la <a href={FUENTE_OFERTA}>oferta educativa de la BUAP</a>{" "}
            (consultada en diciembre de 2026). Una sede puede abrir o cerrar carreras de un año a otro, así que confírmalo en la convocatoria.
          </p>
        </div>
      </section>

      <section className="ed-papel ed-borde-arriba">
        <div className="wrap">
          <BandaGratis titulo={`¿Vas a estudiar en ${s.nombre}? Practica gratis`} />
        </div>
      </section>

      <PreguntasEditorial preguntas={preguntas} />

      <section className="ed-oscuro">
        <div className="wrap">
          <Encabezado
            ceja="Más sedes"
            titulo={
              delComplejo.length > 0 ? (
                <>
                  Complejo Regional <span className="ed-acento">{s.complejo}</span>
                </>
              ) : (
                <>
                  Otras sedes <span className="ed-acento">de la BUAP</span>
                </>
              )
            }
          />
          <ul className="ed-chips" style={{ justifyContent: "center" }}>
            {vecinas.map((x) => (
              <li key={x.slug}>
                <Link href={`/carreras/sedes/${x.slug}`}>
                  <MapPin size={14} aria-hidden /> {x.nombre}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/carreras/sedes">Todas las sedes regionales</Link>
            </li>
          </ul>
          <div className="fila" style={{ justifyContent: "center", marginTop: 40 }}>
            <Link className="ed-boton" href="/mini">
              Hacer el mini diagnóstico
            </Link>
            <Link className="ed-boton sec" href="/guia">
              Ver la guía del examen
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
