import type { Metadata } from "next";
import Link from "next/link";
import { COMPLEJOS, FUENTE_OFERTA, FUENTE_SEDES, SEDES } from "@/lib/sedes";
import { jsonLd, ldLista, ldMigas, metaPagina } from "@/lib/seo";
import { MapPin } from "lucide-react";
import { Encabezado, HeroEditorial } from "@/components/estilos/editorial";
import { BandaGratis, MigasOscuras, SellosGratis } from "@/components/estilos/piezas";

export const metadata: Metadata = metaPagina({
  titulo: "Carreras de la BUAP por sede regional: examen de admisión",
  descripcion: "Qué licenciaturas ofrece la BUAP en Tehuacán, Teziutlán, Atlixco, Zacatlán, Zacapoaxtla, Cuetzalan y sus demás sedes, y qué examen de admisión presentas.",
  ruta: "/carreras/sedes",
});

export default function Sedes() {
  const totalCarreras = new Set(SEDES.flatMap((s) => s.carreras)).size;
  return (
    <div className="editorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Áreas generales", "/carreras"], ["Sedes regionales", "/carreras/sedes"]])) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(ldLista("Sedes regionales de la BUAP", SEDES.map((s) => [`Carreras BUAP en ${s.nombre}`, `/carreras/sedes/${s.slug}`]))) }}
      />
      <HeroEditorial
        arriba={<MigasOscuras ruta={[["Áreas generales", "/carreras"], ["Sedes regionales"]]} />}
        ceja="Fuera de Puebla capital"
        fondo={{ src: "/imagenes/campus-multiaulas.webp", ancho: 2400, alto: 1600 }}
        titulo={<>Carreras de la BUAP por sede regional</>}
        sub={
          <>
            Estudies donde estudies, <u>el examen es el mismo</u>
          </>
        }
        cifras={[
          [String(SEDES.length), "Municipios con sede"],
          [String(COMPLEJOS.length), "Complejos regionales"],
          [String(totalCarreras), "Licenciaturas distintas"],
          ["1", "Mismo examen: EXANI-II"],
        ]}
      >
        <SellosGratis />
      </HeroEditorial>

      <section className="ed-papel">
        <div className="wrap">
          <Encabezado
            ceja="Cinco complejos"
            titulo={
              <>
                Elige tu sede y ve <span className="ed-acento">sus carreras</span>
              </>
            }
          >
            <p className="ed-intro">
              Además de sus facultades en Puebla capital, la BUAP tiene cinco complejos regionales con sedes en {SEDES.length} municipios. El examen de
              admisión es el mismo en todas: presentas el EXANI-II del área de tu carrera, estudies donde estudies.
            </p>
          </Encabezado>
          <ul className="ed-complejos">
            {COMPLEJOS.map((complejo) => {
              const sedes = SEDES.filter((s) => s.complejo === complejo);
              return (
                <li key={complejo}>
                  <h2>
                    <MapPin size={20} aria-hidden /> Complejo Regional {complejo}
                  </h2>
                  <p>
                    {sedes.length} {sedes.length === 1 ? "sede" : "sedes"}
                  </p>
                  <ul className="ed-chips">
                    {sedes.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/carreras/sedes/${s.slug}`} title={s.carreras.join(", ")}>
                          {s.nombre} <small>{s.carreras.length}</small>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
          <p className="ed-letra-chica">
            El número junto a cada sede es cuántas licenciaturas tiene. Fuentes: <a href={FUENTE_SEDES}>resumen de matrícula 2023-2024 de la BUAP</a>{" "}
            (carreras por municipio) y la <a href={FUENTE_OFERTA}>oferta educativa de la BUAP</a> (consultada en diciembre de 2026). Una sede puede abrir o
            cerrar carreras de un año a otro, así que confírmalo en la convocatoria.
          </p>
        </div>
      </section>

      <section className="ed-papel ed-borde-arriba">
        <div className="wrap">
          <BandaGratis titulo="El examen es el mismo: practícalo gratis" />
          <p className="ed-letra-chica">
            <Link href="/carreras#todas">Ver todas las carreras</Link> · <Link href="/examen-admision-buap-2027">Examen de admisión BUAP 2027</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
