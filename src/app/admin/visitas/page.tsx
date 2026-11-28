import Link from "next/link";
import { sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { requerirAdmin } from "@/lib/sesion";
import { CANAL_SQL } from "@/lib/visitas";

export const dynamic = "force-dynamic";
export const metadata = { title: "Visitas" };

async function filas<T>(q: SQL) {
  return ((await db.execute(q)) as unknown as { rows: T[] }).rows ?? [];
}

const PERIODOS = [1, 7, 30, 90] as const;

export default async function Visitas({ searchParams }: { searchParams: Promise<{ dias?: string }> }) {
  await requerirAdmin();
  const pedido = Number((await searchParams).dias);
  const dias = (PERIODOS as readonly number[]).includes(pedido) ? pedido : 7;
  const desde = sql`now() - make_interval(days => ${dias})`;
  const canal = sql.raw(CANAL_SQL);
  // La entrada de cada persona en cada día = su primera página vista de ese día (mexicano).
  const entradas = sql`(select distinct on (visitante, (fecha at time zone 'America/Mexico_City')::date) *
    from visita where fecha > ${desde} order by visitante, (fecha at time zone 'America/Mexico_City')::date, fecha)`;

  const [resumen, embudo, porDia, porCanal, porPublicacion, paginas] = await Promise.all([
    filas<{ vistas: number; personas: number; movil: number }>(sql`
      select count(*)::int as vistas,
        count(distinct (visitante, (fecha at time zone 'America/Mexico_City')::date))::int as personas,
        coalesce(round(100.0 * avg(movil::int)), 0)::int as movil
      from visita where fecha > ${desde}`),
    filas<{ minis: number; minis_fin: number; cuentas: number; pagos: number }>(sql`
      select
        (select count(*)::int from intento where modo = 'mini' and inicia_en > ${desde}) as minis,
        (select count(*)::int from intento where modo = 'mini' and estado = 'enviado' and inicia_en > ${desde}) as minis_fin,
        (select count(*)::int from cuenta where creado_en > ${desde}) as cuentas,
        (select count(*)::int from orden where estado = 'pagada' and creada_en > ${desde}) as pagos`),
    filas<{ dia: string; personas: number; vistas: number }>(sql`
      select to_char((fecha at time zone 'America/Mexico_City')::date, 'DD/MM') as dia,
        count(distinct visitante)::int as personas, count(*)::int as vistas
      from visita where fecha > ${desde} group by (fecha at time zone 'America/Mexico_City')::date order by (fecha at time zone 'America/Mexico_City')::date desc`),
    filas<{ canal: string; personas: number }>(sql`
      select ${canal} as canal, count(*)::int as personas from ${entradas} e group by 1 order by 2 desc limit 15`),
    filas<{ fuente: string; contenido: string; personas: number }>(sql`
      select coalesce(fuente, '—') as fuente, contenido, count(*)::int as personas
      from ${entradas} e where contenido is not null or campana is not null group by 1, 2 order by 3 desc limit 20`),
    filas<{ ruta: string; vistas: number; personas: number }>(sql`
      select ruta, count(*)::int as vistas, count(distinct visitante)::int as personas
      from visita where fecha > ${desde} group by ruta order by 2 desc limit 15`),
  ]);
  const r = resumen[0] ?? { vistas: 0, personas: 0, movil: 0 };
  const e = embudo[0] ?? { minis: 0, minis_fin: 0, cuentas: 0, pagos: 0 };
  const datos: [string, number | string][] = [
    ["Personas", r.personas],
    ["Páginas vistas", r.vistas],
    ["Desde celular", `${r.movil} %`],
    ["Minis empezados", e.minis],
    ["Minis terminados", e.minis_fin],
    ["Cuentas nuevas", e.cuentas],
    ["Compras", e.pagos],
  ];

  return (
    <>
      <div className="fila entre" style={{ flexWrap: "wrap", gap: 8 }}>
        <h1 style={{ fontSize: 40 }}>Visitas</h1>
        <nav className="fila" aria-label="Periodo" style={{ gap: 8 }}>
          {PERIODOS.map((d) => (
            <Link key={d} href={`/admin/visitas?dias=${d}`} className="pastilla" aria-current={d === dias ? "page" : undefined} style={d === dias ? { fontWeight: 800 } : undefined}>
              {d === 1 ? "24 horas" : `${d} días`}
            </Link>
          ))}
        </nav>
      </div>
      <p className="small">Una persona = un navegador en un día; si vuelve otro día cuenta otra vez. No incluye bots ni las páginas de administración.</p>
      <div className="rejilla rejilla-4">
        {datos.map(([t, v]) => (
          <div key={t} className="tarjeta-dato">
            <span className="small">{t}</span>
            <span className="cifra">{v}</span>
          </div>
        ))}
      </div>

      <section className="hoja pila">
        <h2 style={{ fontSize: 24 }}>De dónde llegan</h2>
        <p className="small">Por la etiqueta utm_source del enlace; si no trae, por el sitio de donde vinieron. «directo» = escribieron la dirección o el sitio de origen no la compartió.</p>
        <Tabla cab={["Canal", "Personas"]} filas={porCanal.map((x) => [x.canal, x.personas])} vacio="Aún no hay visitas en este periodo." />
      </section>

      <section className="hoja pila">
        <h2 style={{ fontSize: 24 }}>Por publicación</h2>
        <p className="small">Entradas con utm_content o utm_campaign en el enlace, para saber qué video, publicación o volante trajo gente.</p>
        <Tabla cab={["Fuente", "Publicación", "Personas"]} filas={porPublicacion.map((x) => [x.fuente, x.contenido ?? "—", x.personas])} vacio="Ningún enlace con etiqueta utm en este periodo." />
      </section>

      <section className="hoja pila">
        <h2 style={{ fontSize: 24 }}>Por día</h2>
        <Tabla cab={["Día", "Personas", "Páginas vistas"]} filas={porDia.map((x) => [x.dia, x.personas, x.vistas])} vacio="Sin datos." />
      </section>

      <section className="hoja pila">
        <h2 style={{ fontSize: 24 }}>Páginas más vistas</h2>
        <Tabla cab={["Página", "Vistas", "Personas"]} filas={paginas.map((x) => [x.ruta, x.vistas, x.personas])} vacio="Sin datos." />
      </section>
    </>
  );
}

function Tabla({ cab, filas, vacio }: { cab: string[]; filas: (string | number)[][]; vacio: string }) {
  if (filas.length === 0) return <p>{vacio}</p>;
  return (
    <div className="desplazable">
      <table className="tabla">
        <thead>
          <tr>
            {cab.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((f, i) => (
            <tr key={i}>
              {f.map((v, j) => (
                <td key={j} className={typeof v === "number" ? "num" : undefined}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
