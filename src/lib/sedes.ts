/**
 * Sedes regionales de la BUAP y las licenciaturas de cada una (/carreras/sedes).
 *
 * Fuentes: «Resumen de matrícula 2023-2024» de la BUAP (lista por municipio) y
 * la oferta educativa de la BUAP (serviciosdes.buap.mx/oferta_educativa,
 * consultada en diciembre de 2026), que agrupa las mismas carreras por complejo
 * regional. La convocatoria de cada año manda: una sede puede abrir o cerrar
 * carreras.
 */
import { AREAS_GENERALES, type AreaGeneral } from "./areas-generales";
import { hrefCarrera, slugCarrera } from "./carreras";

export const FUENTE_SEDES = "https://repositorio.buap.mx/rdocencia/public/inf_public/2023/0/Resumen-Matricula-2023-2024.pdf";
export const FUENTE_OFERTA = "https://serviciosdes.buap.mx/oferta_educativa/";

export type Sede = { slug: string; nombre: string; complejo: string; carreras: string[] };

const SEDES_BASE: Omit<Sede, "slug">[] = [
  // Complejo Regional Centro
  { nombre: "San José Chiapa", complejo: "Centro", carreras: ["Ingeniería en Automatización y Autotrónica", "Ingeniería en Procesos y Gestión Industrial", "Ingeniería en Sistemas y Tecnologías de la Información Industrial"] },
  { nombre: "Acajete", complejo: "Centro", carreras: ["Derecho"] },
  { nombre: "Acatzingo", complejo: "Centro", carreras: ["Administración de Empresas", "Enfermería"] },
  { nombre: "Tepeaca", complejo: "Centro", carreras: ["Arquitectura", "Derecho", "Administración y Dirección de Pequeñas y Medianas Empresas", "Negocios Internacionales"] },
  { nombre: "Tecamachalco", complejo: "Centro", carreras: ["Ingeniería Agroindustrial", "Ingeniería Agronómica y Zootecnia"] },
  { nombre: "Los Reyes de Juárez", complejo: "Centro", carreras: ["Ingeniería Agronómica y Zootecnia"] },
  // Complejo Regional Mixteca
  { nombre: "Atlixco", complejo: "Mixteca", carreras: ["Administración de Empresas", "Administración Turística", "Contaduría Pública", "Gastronomía", "Procesos Educativos"] },
  { nombre: "Izúcar de Matamoros", complejo: "Mixteca", carreras: ["Biotecnología", "Ingeniería Agroindustrial", "Químico Farmacobiólogo"] },
  { nombre: "Chiautla de Tapia", complejo: "Mixteca", carreras: ["Administración de Empresas", "Contaduría Pública"] },
  // Complejo Regional Nororiental
  { nombre: "Teziutlán", complejo: "Nororiental", carreras: ["Enfermería", "Estomatología", "Fisioterapia", "Medicina General y Comunitaria", "Nutrición Clínica", "Psicología"] },
  { nombre: "Libres", complejo: "Nororiental", carreras: ["Administración de Empresas", "Contaduría Pública", "Derecho"] },
  { nombre: "Zacapoaxtla", complejo: "Nororiental", carreras: ["Administración de Empresas", "Contaduría Pública"] },
  { nombre: "Cuetzalan", complejo: "Nororiental", carreras: ["Gestión Territorial e Identidad Biocultural"] },
  // Complejo Regional Norte
  { nombre: "Zacatlán", complejo: "Norte", carreras: ["Arquitectura", "Contaduría Pública", "Diseño Gráfico"] },
  { nombre: "Chignahuapan", complejo: "Norte", carreras: ["Administración de Empresas", "Administración Turística", "Derecho"] },
  { nombre: "Huauchinango", complejo: "Norte", carreras: ["Administración de Empresas", "Arquitectura", "Derecho"] },
  { nombre: "Tetela de Ocampo", complejo: "Norte", carreras: ["Enfermería", "Ingeniería Agroforestal"] },
  // Complejo Regional Sur
  {
    nombre: "Tehuacán",
    complejo: "Sur",
    carreras: ["Administración de Empresas", "Arquitectura", "Ciencias Políticas", "Comunicación", "Contaduría Pública", "Derecho", "Diseño Gráfico", "Estomatología", "Medicina", "Nutrición Clínica", "Readaptación y Activación Física"],
  },
];

export const SEDES: Sede[] = SEDES_BASE.map((s) => ({ ...s, slug: slugCarrera(s.nombre) }));
export const COMPLEJOS = ["Centro", "Mixteca", "Nororiental", "Norte", "Sur"] as const;

export const sedePorSlug = (slug: string) => SEDES.find((s) => s.slug === slug);

/** El área general y la página de una carrera del catálogo; sin área si no está en el catálogo. */
export function carreraDeSede(nombre: string): { nombre: string; area?: AreaGeneral; href?: string } {
  const area = AREAS_GENERALES.find((a) => a.grupos.some((g) => g.carreras.includes(nombre)));
  return area ? { nombre, area, href: hrefCarrera(area.slug, nombre) } : { nombre };
}

/** Las sedes donde se ofrece una carrera. */
export const sedesDeCarrera = (nombre: string) => SEDES.filter((s) => s.carreras.includes(nombre));
