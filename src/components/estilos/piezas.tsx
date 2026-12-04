import Link from "next/link";
import Image from "next/image";
import type { FotoLibre } from "@/lib/fotos-estados";
import { Check, type LucideIcon } from "lucide-react";

/**
 * Piezas gráficas del estilo editorial para las páginas de admisión
 * (examen, convocatoria, simulador, sedes, Medicina): sellos de «gratis y sin
 * registro», línea de tiempo con iconos, barra de reparto de preguntas y
 * rejilla de tarjetas con icono.
 */

/** Tres sellos bajo el titular: deja claro que practicar no cuesta ni pide cuenta. */
export function SellosGratis({ claro = false }: { claro?: boolean }) {
  return (
    <ul className={claro ? "ed-sellos ed-sellos-claro" : "ed-sellos"} aria-label="Condiciones del mini diagnóstico">
      {["Gratis", "Sin registro", "20 minutos"].map((t) => (
        <li key={t}>
          <Check size={16} strokeWidth={2.5} aria-hidden />
          {t}
        </li>
      ))}
    </ul>
  );
}

/**
 * Bloque destacado para practicar: qué te llevas y que no pide cuenta ni
 * tarjeta. Va después del encabezado y como cierre de cada página.
 */
export function BandaGratis({
  titulo = "Practica gratis, sin registrarte",
  texto = "Quince preguntas tipo EXANI-II de tu área (18 si vas por Medicina). Al terminar ves lo que dominas, lo que te falta y tus 3 prioridades. No pedimos correo ni tarjeta.",
  hrefMini = "/mini",
}: {
  titulo?: string;
  texto?: string;
  hrefMini?: string;
}) {
  return (
    <aside className="ed-gratis" aria-label="Practica gratis">
      <div className="ed-gratis-sello" aria-hidden>
        <span>Gratis</span>
        <small>sin registro</small>
      </div>
      <div className="ed-gratis-texto">
        <h2>{titulo}</h2>
        <p>{texto}</p>
        <ul>
          <li>
            <Check size={16} strokeWidth={2.5} aria-hidden /> No creas cuenta
          </li>
          <li>
            <Check size={16} strokeWidth={2.5} aria-hidden /> No pedimos tarjeta
          </li>
          <li>
            <Check size={16} strokeWidth={2.5} aria-hidden /> Explicación de cada opción
          </li>
        </ul>
      </div>
      <div className="ed-gratis-botones">
        <Link className="ed-boton" href={hrefMini}>
          Hacer el mini diagnóstico
        </Link>
        <Link className="ed-boton ed-boton-claro" href="/guia-interactiva-exani-ii">
          Abrir la guía interactiva
        </Link>
      </div>
    </aside>
  );
}

export type Hito = { icono: LucideIcon; titulo: string; fecha?: string; texto?: React.ReactNode };

/** Línea de tiempo vertical: un icono por etapa, la fecha en píldora y el detalle. */
export function LineaTiempo({ hitos, etiquetaFecha }: { hitos: Hito[]; etiquetaFecha?: string }) {
  return (
    <ol className="ed-tiempo">
      {hitos.map(({ icono: I, titulo, fecha, texto }, i) => (
        <li key={titulo}>
          <span className="ed-tiempo-nodo" aria-hidden>
            <I size={20} strokeWidth={1.75} />
          </span>
          <div className="ed-tiempo-cuerpo">
            <span className="ed-tiempo-paso">Paso {String(i + 1).padStart(2, "0")}</span>
            <h3>{titulo}</h3>
            {fecha && (
              <span className="ed-tiempo-fecha">
                {etiquetaFecha && <span className="sr-only">{etiquetaFecha}: </span>}
                {fecha}
              </span>
            )}
            {texto && <p>{texto}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export type Parte = { nombre: string; n: number; color: string; href?: string; nota?: string };

/** Barra horizontal con el reparto de preguntas del examen y su leyenda. */
export function BarraReparto({ partes, etiqueta, sinTotal = false }: { partes: Parte[]; etiqueta: string; sinTotal?: boolean }) {
  const total = partes.reduce((s, p) => s + p.n, 0);
  return (
    <figure className="ed-reparto">
      <div className="ed-reparto-barra" role="img" aria-label={`${etiqueta}: ${partes.map((p) => `${p.nombre} ${p.n}`).join(", ")}${sinTotal ? "" : `. Total ${total}`}.`}>
        {partes.map((p) => (
          <span key={p.nombre} style={{ flexGrow: p.n, background: p.color }} title={`${p.nombre}: ${p.n}`}>
            <b>{p.n}</b>
          </span>
        ))}
      </div>
      <figcaption>
        <ul className="ed-reparto-leyenda">
          {partes.map((p) => (
            <li key={p.nombre}>
              <i style={{ background: p.color }} aria-hidden />
              <span>{p.href ? <Link href={p.href}>{p.nombre}</Link> : p.nombre}</span>
              <b>{p.n}</b>
              {p.nota && <small>{p.nota}</small>}
            </li>
          ))}
          {!sinTotal && (
            <li className="ed-reparto-total">
              <span>Total</span>
              <b>{total}</b>
            </li>
          )}
        </ul>
      </figcaption>
    </figure>
  );
}

export type Ficha = { icono: LucideIcon; titulo: string; texto?: React.ReactNode };

/** Tarjetas con un icono en círculo. `tono="oscuro"` para fondos oscuros. */
export function RejillaIconos({ fichas, tono = "claro", alerta = false }: { fichas: Ficha[]; tono?: "claro" | "oscuro"; alerta?: boolean }) {
  return (
    <ul className={`ed-iconos ed-iconos-${tono}${alerta ? " ed-iconos-alerta" : ""}`}>
      {fichas.map(({ icono: I, titulo, texto }) => (
        <li key={titulo}>
          <span className="ed-iconos-circulo" aria-hidden>
            <I size={22} strokeWidth={1.75} />
          </span>
          <h3>{titulo}</h3>
          {texto && <p>{texto}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Migas de pan para las páginas con encabezado oscuro. */
export function MigasOscuras({ ruta }: { ruta: [string, string?][] }) {
  return (
    <nav className="ed-migas" aria-label="Ruta">
      {ruta.map(([t, href], i) => (
        <span key={t}>
          {i > 0 && <span aria-hidden> / </span>}
          {href ? <Link href={href}>{t}</Link> : <span aria-current="page">{t}</span>}
        </span>
      ))}
    </nav>
  );
}

/** Preguntas frecuentes en acordeón, con el mismo estilo que la Guía. */
export function PreguntasEditorial({ preguntas, titulo = "Preguntas frecuentes", id = "preguntas" }: { preguntas: { p: string; r: React.ReactNode }[]; titulo?: string; id?: string }) {
  return (
    <section className="ed-papel ed-borde-arriba" aria-labelledby={id}>
      <div className="wrap ed-faq">
        <header className="ed-encabezado">
          <span className="ed-ojo">Dudas</span>
          <h2 className="ed-h2" id={id}>
            {titulo}
          </h2>
        </header>
        {preguntas.map(({ p, r }, i) => (
          <details key={p} open={i === 0}>
            <summary>
              <span>{p}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <div className="ed-faq-respuesta">{r}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

export type Ruta = {
  href: string;
  icono: LucideIcon;
  acento: string;
  titulo: string;
  /** Carreras de ejemplo, para que se entienda a quién le toca. */
  ejemplos: string[];
  /** Módulos que se suman a las áreas comunes: [nombre, preguntas]. */
  modulos: [string, number][];
  /** Preguntas de las áreas comunes, para la barrita del examen. */
  comunes: number;
};

/**
 * Tarjeta completa y clicable de un área de examen: icono de las carreras,
 * ejemplos, la barrita de cómo queda su examen y una llamada «Ver temario».
 */
export function TarjetasRuta({ rutas, cta = "Ver carreras y temario" }: { rutas: Ruta[]; cta?: string }) {
  return (
    <ul className="ed-rutas">
      {rutas.map((r) => {
        const total = r.comunes + r.modulos.reduce((s, [, n]) => s + n, 0);
        const I = r.icono;
        return (
          <li key={r.href} style={{ "--acento": r.acento } as React.CSSProperties}>
            <Link href={r.href}>
              <span className="ed-rutas-icono" aria-hidden>
                <I size={28} strokeWidth={1.75} />
              </span>
              <span className="ed-rutas-ceja">Si vas por</span>
              <b className="ed-rutas-titulo">{r.titulo}</b>
              <span className="ed-rutas-ejemplos">Ej.: {r.ejemplos.join(", ")}</span>
              <span className="ed-rutas-examen">
                <span className="ed-rutas-barra" aria-hidden>
                  <i style={{ flexGrow: r.comunes }} />
                  {r.modulos.map(([m, n], k) => (
                    <i key={m} className={k === 0 ? "uno" : "dos"} style={{ flexGrow: n }} />
                  ))}
                </span>
                <span className="ed-rutas-modulos">
                  <span>
                    <i className="comun" aria-hidden /> Áreas comunes · {r.comunes}
                  </span>
                  {r.modulos.map(([m, n], k) => (
                    <span key={m}>
                      <i className={k === 0 ? "uno" : "dos"} aria-hidden /> {m} · {n}
                    </span>
                  ))}
                </span>
                <span className="ed-rutas-total">{total} preguntas en tu examen</span>
              </span>
              <span className="ed-rutas-cta">
                {cta} <span aria-hidden>→</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Módulo del examen como tarjeta clicable: icono, nombre, preguntas y «Ver temario». */
export function TarjetasModulo({ modulos }: { modulos: { href: string; icono: React.ReactNode; nombre: string; detalle: string; acento: string }[] }) {
  return (
    <ul className="ed-modulo-enlaces">
      {modulos.map((m) => (
        <li key={m.href} style={{ "--acento": m.acento } as React.CSSProperties}>
          <Link href={m.href}>
            <span className="ed-rutas-icono" aria-hidden>
              {m.icono}
            </span>
            <b>{m.nombre}</b>
            <small>{m.detalle}</small>
            <span className="ed-rutas-cta">
              Ver temario <span aria-hidden>→</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Foto grande con su lugar encima y el crédito de Wikimedia Commons debajo. */
export function FotoConCredito({ foto }: { foto: FotoLibre }) {
  return (
    <figure className="ed-foto-uni">
      <div className="ed-foto-uni-marco">
        <Image src={foto.src} alt={foto.lugar} width={foto.ancho} height={foto.alto} sizes="(min-width: 1200px) 1120px, 100vw" />
        <span className="ed-foto-uni-lugar">{foto.lugar}</span>
      </div>
      <figcaption>
        Foto: <a href={foto.origen}>{foto.autor}</a>, {foto.licenciaUrl ? <a href={foto.licenciaUrl}>{foto.licencia}</a> : foto.licencia}, vía Wikimedia Commons.
      </figcaption>
    </figure>
  );
}
