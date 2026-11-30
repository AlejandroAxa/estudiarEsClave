import { areaGeneralPorSlug, totalCarreras } from "@/lib/areas-generales";
import { imagenOg, TAMANO_OG } from "@/lib/imagen-og";

export const alt = "Área general de la BUAP y su examen de admisión";
export const size = TAMANO_OG;
export const contentType = "image/png";

export default async function Imagen({ params }: { params: Promise<{ slug: string }> }) {
  const a = areaGeneralPorSlug((await params).slug);
  if (!a) return imagenOg({ ceja: "Examen de admisión BUAP", titulo: "Carreras de la BUAP y su EXANI-II" });
  return imagenOg({ ceja: "Examen de admisión BUAP", titulo: a.nombre, pie: `${totalCarreras(a)} licenciaturas · Diagnóstico gratis` });
}
