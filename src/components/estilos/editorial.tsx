import Image from "next/image";

/**
 * Piezas del estilo «editorial» (referencia: infinityideas.studio): ceja en
 * píldora, titulares en mayúsculas con mucho aire entre letras, una franja de
 * cifras, tarjetas numeradas y una marquesina. Se usa en Guía, Preguntas y
 * Áreas generales.
 */
export function HeroEditorial({
  ceja,
  titulo,
  sub,
  cifras = [],
  fondo,
  cejaEnTitulo = false,
  arriba,
  children,
}: {
  /** Va antes de la ceja, por ejemplo las migas de pan. */
  arriba?: React.ReactNode;
  ceja: string;
  /** La ceja forma parte del H1 (se ve igual): úsalo cuando el titular no dice qué busca la gente. */
  cejaEnTitulo?: boolean;
  titulo: React.ReactNode;
  sub?: React.ReactNode;
  cifras?: [string, string][];
  /** Foto opcional detrás del encabezado, en transparencia. */
  fondo?: { src: string; ancho: number; alto: number };
  children?: React.ReactNode;
}) {
  return (
    <section className={fondo ? "ed-hero ed-hero-con-fondo" : "ed-hero"}>
      {fondo && (
        <Image
          className="ed-hero-fondo"
          src={fondo.src}
          alt=""
          width={fondo.ancho}
          height={fondo.alto}
          sizes="100vw"
          priority
        />
      )}
      <div className="wrap">
        {arriba}
        {cejaEnTitulo ? (
          <h1 className="ed-h1">
            <span className="ed-ceja">
              {ceja}
              <span className="sr-only">: </span>
            </span>
            {titulo}
          </h1>
        ) : (
          <>
            <span className="ed-ceja">{ceja}</span>
            <h1 className="ed-h1">{titulo}</h1>
          </>
        )}
        {sub && <p className="ed-sub">{sub}</p>}
        {children}
        {cifras.length > 0 && (
          <dl className="ed-cifras">
            {cifras.map(([n, t]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

export function Marquesina({
  items,
  etiqueta,
}: {
  items: string[];
  etiqueta: string;
}) {
  const fila = (oculta: boolean) => (
    <ul aria-hidden={oculta || undefined}>
      {items.map((t, k) => (
        <li key={k}>{t}</li>
      ))}
    </ul>
  );
  return (
    <div className="ed-marquesina" role="region" aria-label={etiqueta}>
      <div className="ed-marquesina-pista">
        {fila(false)}
        {fila(true)}
      </div>
    </div>
  );
}

export function Encabezado({
  ceja,
  titulo,
  children,
}: {
  ceja: string;
  titulo: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="ed-encabezado">
      <span className="ed-ojo">{ceja}</span>
      <h2 className="ed-h2">{titulo}</h2>
      {children}
    </header>
  );
}
