import type { Metadata } from "next";
import Link from "next/link";
import { ESTADOS, OTRO_EXAMEN, siglasDe } from "@/lib/estados";
import { jsonLd, ldLista, ldMigas, ldPreguntas, metaPagina } from "@/lib/seo";
import { Ban, MapPin } from "lucide-react";
import { Encabezado, HeroEditorial } from "@/components/estilos/editorial";
import { BandaGratis, PreguntasEditorial, RejillaIconos, SellosGratis } from "@/components/estilos/piezas";

export const metadata: Metadata = metaPagina({
  titulo: "Universidades que piden el EXANI-II, por estado",
  descripcion: `Las universidades públicas de ${ESTADOS.length} estados que piden el EXANI-II del CENEVAL para entrar a licenciatura, cuáles usan otro examen y cómo practicar gratis.`,
  ruta: "/exani-ii-por-estado",
});

const PREGUNTAS = [
  {
    p: "¿Qué universidades piden el EXANI-II?",
    r: `Muchas universidades públicas estatales. En esta página están las de ${ESTADOS.length} estados, entre ellas la UANL, la UAEMéx, la UV, la UADY, la BUAP y la UACH.`,
  },
  {
    p: "¿El EXANI-II es igual en todas las universidades?",
    r: "Las áreas que presentan todos son las mismas: Comprensión lectora, Redacción indirecta, Pensamiento matemático e Inglés, que es diagnóstico. Cambian los dos módulos específicos, que cada universidad elige según la carrera, y algunas universidades, como la BUAP, tienen una versión propia.",
  },
  {
    p: "¿Qué universidades no usan el EXANI-II?",
    r: `${OTRO_EXAMEN.map((o) => `La ${o.siglas} (${o.estado}) usa ${o.examen}`).join(". ")}. La UNAM, el IPN y la UAM también tienen examen propio.`,
  },
];

export default function ExaniPorEstado() {
  const totalUniversidades = ESTADOS.reduce((n, e) => n + e.universidades.length, 0);
  return (
    <div className="editorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["EXANI-II por estado", "/exani-ii-por-estado"]])) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(ldLista("Universidades que piden el EXANI-II, por estado", ESTADOS.map((e) => [`EXANI-II en ${e.nombre}`, `/exani-ii-por-estado/${e.slug}`]))),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldPreguntas(PREGUNTAS)) }} />
      <HeroEditorial
        ceja="EXANI-II del CENEVAL en México"
        fondo={{ src: "/imagenes/guia-buap.webp", ancho: 1600, alto: 1067 }}
        titulo={<>Universidades que piden el EXANI-II, por estado</>}
        sub={
          <>
            Busca tu estado y ve <u>qué examen te toca</u>
          </>
        }
        cifras={[
          [String(ESTADOS.length), "Estados"],
          [String(totalUniversidades), "Universidades públicas"],
          ["3", "Áreas comunes que cuentan"],
          ["30", "Preguntas por área común"],
        ]}
      >
        <SellosGratis />
      </HeroEditorial>

      <section className="ed-papel" aria-labelledby="estados">
        <div className="wrap">
          <Encabezado
            ceja="Elige tu estado"
            titulo={
              <span id="estados">
                Estados <span className="ed-acento">y universidades</span>
              </span>
            }
          >
            <p className="ed-intro">
              El EXANI-II del CENEVAL es el examen de admisión de muchas universidades públicas de México. Busca tu estado para ver cuál lo pide y qué
              conviene saber de su proceso.
            </p>
          </Encabezado>
          <ul className="ed-estados">
            {ESTADOS.map((e) => (
              <li key={e.slug}>
                <Link href={`/exani-ii-por-estado/${e.slug}`}>
                  <span className="ed-estados-pin" aria-hidden>
                    <MapPin size={18} />
                  </span>
                  <b>{e.nombre}</b>
                  <span className="ed-estados-siglas">{siglasDe(e)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ed-oscuro" aria-labelledby="otro">
        <div className="wrap">
          <Encabezado
            ceja="Ojo"
            titulo={
              <span id="otro">
                Universidades que usan <span className="ed-acento">otro examen</span>
              </span>
            }
          >
            <p className="ed-intro">Antes de estudiar, confirma qué examen te toca. Estas universidades no piden el EXANI-II:</p>
          </Encabezado>
          <RejillaIconos
            tono="oscuro"
            alerta
            fichas={[
              ...OTRO_EXAMEN.map((o) => ({
                icono: Ban,
                titulo: `${o.siglas} (${o.estado})`,
                texto: <a href={o.fuente}>{o.examen}</a>,
              })),
              { icono: Ban, titulo: "UNAM, IPN y UAM (Ciudad de México)", texto: "Cada una tiene su propio examen." },
            ]}
          />
        </div>
      </section>

      <section className="ed-papel">
        <div className="wrap">
          <BandaGratis
            titulo="Las áreas comunes son iguales en todo el país"
            texto="Comprensión lectora, Redacción indirecta y Pensamiento matemático vienen en todos los EXANI-II. El mini diagnóstico sigue la estructura de la BUAP, pero esas preguntas te sirven igual. Sin correo ni tarjeta."
          />
        </div>
      </section>

      <PreguntasEditorial preguntas={PREGUNTAS} />

      <section className="ed-cierre">
        <div className="wrap">
          <span className="ed-ojo">Siguiente paso</span>
          <h2 className="ed-h2">
            Practica el EXANI-II <span className="ed-acento">de tu estado.</span>
          </h2>
          <SellosGratis />
          <div className="fila" style={{ justifyContent: "center" }}>
            <Link className="ed-boton" href="/mini">
              Hacer el mini diagnóstico
            </Link>
            <Link className="ed-boton sec" href="/areas">
              Ver el temario del EXANI-II
            </Link>
          </div>
          <p className="ed-letra-chica">
            Revisado en diciembre de 2026 con las convocatorias 2026 de cada universidad o, cuando no estaban a la mano, con los resúmenes de Mextudia.
            Cada página de estado enlaza su fuente. Una universidad puede cambiar de examen de un año a otro, así que confírmalo en su convocatoria.
            Estudiar es Clave no tiene relación con el CENEVAL ni con estas universidades.
          </p>
        </div>
      </section>
    </div>
  );
}
