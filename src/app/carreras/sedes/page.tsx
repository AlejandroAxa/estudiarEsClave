import type { Metadata } from "next";
import Link from "next/link";
import { COMPLEJOS, FUENTE_OFERTA, FUENTE_SEDES, SEDES } from "@/lib/sedes";
import { jsonLd, ldLista, ldMigas, metaPagina } from "@/lib/seo";

export const metadata: Metadata = metaPagina({
  titulo: "Carreras de la BUAP por sede regional: examen de admisión",
  descripcion: "Qué licenciaturas ofrece la BUAP en Tehuacán, Teziutlán, Atlixco, Zacatlán, Zacapoaxtla, Cuetzalan y sus demás sedes, y qué examen de admisión presentas.",
  ruta: "/carreras/sedes",
});

export default function Sedes() {
  return (
    <div className="wrap band pila angosto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Áreas generales", "/carreras"], ["Sedes regionales", "/carreras/sedes"]])) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(ldLista("Sedes regionales de la BUAP", SEDES.map((s) => [`Carreras BUAP en ${s.nombre}`, `/carreras/sedes/${s.slug}`]))) }}
      />
      <nav className="migas migas-claras" aria-label="Ruta">
        <Link href="/carreras">Áreas generales</Link> <span aria-hidden>/</span> <span>Sedes regionales</span>
      </nav>
      <h1 style={{ fontSize: "clamp(32px,5vw,56px)" }}>Carreras de la BUAP por sede regional</h1>
      <p className="lead">
        Además de sus facultades en Puebla capital, la BUAP tiene cinco complejos regionales con sedes en {SEDES.length} municipios. El examen de
        admisión es el mismo en todas: presentas el EXANI-II del área de tu carrera, estudies donde estudies.
      </p>
      {COMPLEJOS.map((complejo) => (
        <section key={complejo} className="pila" aria-labelledby={`complejo-${complejo}`}>
          <h2 id={`complejo-${complejo}`}>Complejo Regional {complejo}</h2>
          <ul className="lista">
            {SEDES.filter((s) => s.complejo === complejo).map((s) => (
              <li key={s.slug}>
                <Link href={`/carreras/sedes/${s.slug}`}>{s.nombre}</Link>: {s.carreras.join(", ")}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="small">
        Fuentes: <a href={FUENTE_SEDES}>resumen de matrícula 2023-2024 de la BUAP</a> (carreras por municipio) y la{" "}
        <a href={FUENTE_OFERTA}>oferta educativa de la BUAP</a> (consultada en diciembre de 2026). Una sede puede abrir o cerrar carreras de un año a
        otro, así que confírmalo en la convocatoria.
      </p>
      <div className="fila">
        <Link className="btn" href="/mini">
          Hacer el mini diagnóstico gratis
        </Link>
        <Link className="btn sec" href="/carreras#todas">
          Ver todas las carreras
        </Link>
      </div>
    </div>
  );
}
