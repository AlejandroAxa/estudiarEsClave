import type { Metadata } from "next";
import { jsonLd, ldMigas, elQueQuepa, LARGO_DESCRIPCION, metaPagina } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AREAS, TIPOS, areaPorSlug } from "@/lib/areas-exani";
import { BIBLIOGRAFIA } from "@/lib/bibliografia-exani";
import { areaGeneralPorSlug } from "@/lib/areas-generales";
import { carreraHomonima, hrefCarrera } from "@/lib/carreras";
import { IconoArea, TrazoArea } from "@/components/area-exani";
import { IlustracionArea, acentoDe } from "@/components/ilustracion-area";
import { VideoCorto } from "@/components/video-corto";
import { BotonYouTube } from "@/components/boton-youtube";
import { videosDeArea } from "@/lib/videos";

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = areaPorSlug((await params).slug);
  if (!a) return {};
  return metaPagina({
    titulo: elQueQuepa([`${a.nombre} EXANI-II: temario y pregunta resuelta`, `${a.nombre} EXANI-II: temario y examen`, `${a.nombre} EXANI-II: temario`], 65),
    descripcion: elQueQuepa(
      [
        `${a.nombre} trae ${a.reactivos} reactivos en el EXANI-II. ${a.lema} Temario por subárea, bibliografía y una pregunta resuelta paso a paso.`,
        `${a.nombre} trae ${a.reactivos} reactivos en el EXANI-II. Temario por subárea, bibliografía y una pregunta resuelta paso a paso.`,
        `${a.nombre} en el EXANI-II: ${a.reactivos} reactivos, temario, bibliografía y una pregunta resuelta.`,
      ],
      LARGO_DESCRIPCION,
    ),
    ruta: `/areas/${a.slug}`,
    imagenPropia: true,
  });
}

export default async function PaginaArea({ params }: { params: Promise<{ slug: string }> }) {
  const a = areaPorSlug((await params).slug);
  if (!a) notFound();
  const tipo = TIPOS[a.tipo];
  const bib = BIBLIOGRAFIA[a.slug] ?? [];
  const max = Math.max(...a.subareas.map((s) => s.reactivos));
  const relacionadas = a.relacionadas.map(areaPorSlug).filter((x) => x !== undefined);
  const letras = ["A", "B", "C"];
  const videos = videosDeArea(a.slug);
  const carrera = carreraHomonima(a.nombre);

  const dos = (n: number) => String(n).padStart(2, "0");
  const cuenta = a.tipo === "diagnostica" ? "No cuenta" : "Sí cuenta";
  const temasTotales = a.subareas.reduce((n, s) => n + s.temario.length, 0);

  return (
    <div className="al" style={{ "--acento": acentoDe(a.slug) } as React.CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ldMigas([["Áreas del EXANI-II", "/areas"], [a.nombre, `/areas/${a.slug}`]])) }} />

      {/* 1. Encabezado: qué es, cuánto pesa y qué hacer */}
      <section className="noche area-hero al-hero">
        <div className="wrap area-hero-rejilla" style={{ position: "relative", zIndex: 1 }}>
          <div>
            <nav className="migas" aria-label="Ruta">
              <Link href="/areas">Áreas del EXANI-II</Link> <span aria-hidden>/</span> <span>{a.nombre}</span>
            </nav>
            <p className="al-ceja" style={{ marginTop: 22 }}>
              <i aria-hidden /> {tipo.nombre}
            </p>
            <div className="area-titulo">
              <span className="area-icono">
                <IconoArea nombre={a.icono} size={34} color="var(--acento)" />
              </span>
              <h1>
                {a.nombre}
                <span className="h1-linea tras"> en el EXANI-II</span>
              </h1>
            </div>
            <p className="disp area-lema">{a.lema}</p>
            <p className="lead al-def">{a.definicion}</p>
            <div className="fila al-acciones">
              <Link className="btn" href="/mini">
                Hacer el mini diagnóstico gratis
              </Link>
              <a className="btn sec" href="#temario">
                Ver el temario
              </a>
            </div>
          </div>
          <IlustracionArea slug={a.slug} />
        </div>
        <TrazoArea slug={a.slug} />
      </section>

      {/* 2. Franja de cifras */}
      <div className="wrap al-franja-wrap">
        <dl className="al-franja">
          <div>
            <dt>reactivos</dt>
            <dd>{a.reactivos}</dd>
          </div>
          <div>
            <dt>{a.subareas.length === 1 ? "subárea" : "subáreas"}</dt>
            <dd>{a.subareas.length}</dd>
          </div>
          <div>
            <dt>temas</dt>
            <dd>{temasTotales}</dd>
          </div>
          <div>
            <dt>en el puntaje global</dt>
            <dd className="al-texto">{cuenta}</dd>
          </div>
        </dl>
        <p className="xs al-nota">{tipo.nota}</p>
      </div>

      <nav className="wrap al-indice" aria-label="En esta página">
        <a href="#reparto">Reparto</a>
        <a href="#temario">Temario</a>
        <a href="#pregunta">Pregunta resuelta</a>
        {videos.length > 0 && <a href="#videos">En video</a>}
        <a href="#estudiar">Cómo estudiarla</a>
        <a href="#bibliografia">Bibliografía</a>
      </nav>

      {/* 3. Reparto por subárea */}
      <section className="al-seccion" id="reparto">
        <div className="wrap">
          <header className="al-cabeza">
            <p className="al-ceja">
              <i aria-hidden /> Cómo se reparte
            </p>
            <h2>
              {a.reactivos} reactivos en {a.subareas.length} {a.subareas.length === 1 ? "subárea" : "subáreas"}
            </h2>
            <p className="small">{a.ejemploGuia ? "Fuente: Guía para el sustentante, CENEVAL 2025." : "Fuente: CENEVAL para la BUAP, 2026."}</p>
          </header>
          <ol className="al-reparto">
            {a.subareas.map((s, i) => (
              <li key={s.nombre} className="al-tarjeta">
                <div className="al-reparto-cifra">
                  <span className="cifra">{s.reactivos}</span>
                  <span className="xs">reactivos</span>
                </div>
                <div>
                  <span className="al-num">{dos(i + 1)}</span>
                  <h3>{s.nombre}</h3>
                  <span className="al-barra" aria-hidden>
                    <span style={{ width: `${(s.reactivos / max) * 100}%` }} />
                  </span>
                  <p className="small" style={{ margin: 0 }}>
                    {s.temas.join(" · ")}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Temario */}
      <section className="al-seccion al-alterna" id="temario">
        <div className="wrap">
          <header className="al-cabeza">
            <p className="al-ceja">
              <i aria-hidden /> Temario
            </p>
            <h2>Lo que tienes que dominar</h2>
          </header>
          <div className="al-temario">
            {a.subareas.map((s, i) => (
              <article key={s.nombre} className="al-tarjeta">
                <span className="al-num">Subárea {dos(i + 1)}</span>
                <h3>{s.nombre}</h3>
                <ul className="al-lista">
                  {s.temario.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Pregunta resuelta */}
      <section className="al-seccion" id="pregunta">
        <div className="wrap al-dividida">
          <header className="al-cabeza al-pegada">
            <p className="al-ceja">
              <i aria-hidden /> Pregunta resuelta
            </p>
            <h2>Así se ve una pregunta de {a.nombre}</h2>
            <p className="small">Es original de Estudiar es Clave, con el mismo formato del examen: tres opciones y una sola correcta. Abajo de cada opción va por qué sí o por qué no.</p>
            {a.ejemploGuia ? (
              <aside className="al-aviso">
                <b>En la guía oficial</b>
                <p className="small">
                  El ejemplo del CENEVAL para esta área está en las páginas {a.ejemploGuia.paginas} de la <i>Guía para el sustentante EXANI-II</i> (junio de
                  2025): {a.ejemploGuia.resumen}
                </p>
                <p className="xs" style={{ marginBottom: 0 }}>
                  No reproducimos las preguntas de la guía. Consúltala gratis en el sitio del CENEVAL.
                </p>
              </aside>
            ) : a.fuente ? (
              <aside className="al-aviso">
                <b>Fuente oficial</b>
                <p className="small">
                  {a.fuente.url ? (
                    <a href={a.fuente.url} target="_blank" rel="noopener noreferrer">
                      {a.fuente.titulo}
                    </a>
                  ) : (
                    a.fuente.titulo
                  )}
                  . {a.fuente.ejemplos}
                </p>
                {a.fuente.nota && <p className="small">{a.fuente.nota}</p>}
                <p className="xs" style={{ marginBottom: 0 }}>
                  No reproducimos las preguntas del CENEVAL. Consulta el temario gratis en su sitio.
                </p>
              </aside>
            ) : null}
          </header>
          <article className="al-tarjeta pila al-pregunta">
            <span className="al-num">Pregunta original · {a.nombre}</span>
            {a.muestra.contexto && <blockquote className="contexto">{a.muestra.contexto}</blockquote>}
            <p className="pregunta">{a.muestra.enunciado}</p>
            <ol className="opciones">
              {a.muestra.opciones.map((o, i) => (
                <li key={o.texto} className={`opcion${o.correcta ? " correcta" : ""}`}>
                  <span className="burbuja" aria-hidden>
                    {letras[i]}
                  </span>
                  <span>
                    {o.texto}
                    {o.correcta && (
                      <span className="sem ok" style={{ marginLeft: 8 }}>
                        Correcta
                      </span>
                    )}
                    <span className="porque" style={{ display: "block" }}>
                      {o.porque}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="porque">
              <b>Por qué:</b> {a.muestra.explicacion}
            </div>
          </article>
        </div>
      </section>

      {/* 5b. Explicado en video (Shorts del canal) */}
      {videos.length > 0 && (
        <section className="al-seccion noche al-videos" id="videos">
          <div className="wrap">
            <header className="al-cabeza">
              <p className="al-ceja">
                <i aria-hidden /> En video
              </p>
              <h2>Trucos de {a.nombre} en menos de un minuto</h2>
              <p className="small">
                {videos.length === 1 ? "Un video corto" : `${videos.length} videos cortos`} de nuestro canal de YouTube, con trucos para resolver estas preguntas rápido.
              </p>
            </header>
            <div className="videos-rejilla">
              {videos.map((v) => (
                <VideoCorto key={v.id} video={v} />
              ))}
            </div>
            <p style={{ marginTop: 20, marginBottom: 0 }}>
              <BotonYouTube variante="boton" texto="Ver más videos en YouTube" />
            </p>
          </div>
        </section>
      )}

      {/* 6. Cómo estudiarla, en pasos */}
      <section className="al-seccion al-alterna" id="estudiar">
        <div className="wrap">
          <header className="al-cabeza">
            <p className="al-ceja">
              <i aria-hidden /> Cómo estudiarla
            </p>
            <h2>{a.consejo.length === 1 ? "Un consejo" : `${a.consejo.length} consejos`} antes de empezar</h2>
          </header>
          <ol className="al-pasos">
            {a.consejo.map((c, i) => (
              <li key={c} className="al-tarjeta">
                <span className="al-paso-num cifra" aria-hidden>
                  {i + 1}
                </span>
                <p>{c}</p>
              </li>
            ))}
          </ol>
          {(a.carreras || areaGeneralPorSlug(a.slug) || carrera) && (
            <div className="al-tarjeta al-carreras">
              {a.carreras && (
                <p style={{ margin: 0 }}>
                  <b>Suele pedirse en:</b> {a.carreras} <span className="small">Tu universidad decide los módulos: revísalo en su convocatoria.</span>
                </p>
              )}
              {areaGeneralPorSlug(a.slug) && (
                <Link className="btn sec chico" href={`/carreras/${a.slug}`}>
                  Ver las carreras y su diagnóstico
                </Link>
              )}
              {carrera && (
                <Link className="btn sec chico" href={hrefCarrera(carrera.area.slug, carrera.nombre)}>
                  Examen de admisión a {carrera.nombre} en la BUAP
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 7. Bibliografía como preguntas frecuentes */}
      <section className="al-seccion" id="bibliografia">
        <div className="wrap al-dividida">
          <header className="al-cabeza">
            <p className="al-ceja">
              <i aria-hidden /> Bibliografía de apoyo
            </p>
            <h2>Con qué libros estudiar</h2>
          </header>
          {bib.length > 0 ? (
            <details className="al-tarjeta al-acordeon">
              <summary>
                {bib.length} {bib.length === 1 ? "referencia recomendada" : "referencias recomendadas"} por el CENEVAL{a.ejemploGuia ? "" : " en el temario de la BUAP"}
              </summary>
              <ol>
                {bib.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ol>
            </details>
          ) : (
            <p className="al-tarjeta small" style={{ margin: 0 }}>
              {a.slug === "comprension-lectora"
                ? "La guía no recomienda bibliografía para esta área: no evalúa contenidos, sino tu habilidad para leer textos variados. Lo que más ayuda es leer seguido y de todo."
                : "El CENEVAL todavía no publica bibliografía para esta área. La agregaremos en cuanto salga el temario oficial."}
            </p>
          )}
        </div>
      </section>

      {/* 8. Cierre */}
      <section className="noche al-cierre">
        <div className="wrap">
          <div className="al-cierre-caja">
            <div>
              <p className="al-ceja">
                <i aria-hidden /> Siguiente paso
              </p>
              <h2>Mide cómo vas en {a.nombre}</h2>
              <p className="lead" style={{ margin: 0 }}>
                El mini diagnóstico toma 20 minutos y no pide registro. Con cuenta, el diagnóstico completo te da tus prioridades por subárea.
              </p>
            </div>
            <div className="al-cierre-botones">
              <Link className="btn" href="/mini">
                Hacer el mini diagnóstico gratis
              </Link>
              <Link className="btn sec" href="/entrar">
                Crear cuenta y hacer el diagnóstico
              </Link>
            </div>
          </div>

          {relacionadas.length > 0 && (
            <nav aria-label="Áreas relacionadas" className="al-relacionadas">
              <p className="al-ceja">
                <i aria-hidden /> También te puede servir
              </p>
              <div className="al-rel-rejilla">
                {relacionadas.map((r) => (
                  <Link key={r.slug} href={`/areas/${r.slug}`} className="al-rel">
                    <IconoArea nombre={r.icono} size={22} color="var(--lila)" />
                    <span>
                      <b>{r.nombre}</b>
                      <span className="xs">{r.reactivos} reactivos</span>
                    </span>
                    <span aria-hidden>→</span>
                  </Link>
                ))}
                <Link href="/areas" className="al-rel">
                  <IconoArea nombre="BookOpen" size={22} color="var(--lila)" />
                  <span>
                    <b>Todas las áreas</b>
                    <span className="xs">Temario completo</span>
                  </span>
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </nav>
          )}
          <p className="xs" style={{ marginTop: 32, marginBottom: 0 }}>
            Estudiar es Clave no tiene relación con el CENEVAL. Las preguntas de esta página son originales.
          </p>
        </div>
      </section>
    </div>
  );
}
