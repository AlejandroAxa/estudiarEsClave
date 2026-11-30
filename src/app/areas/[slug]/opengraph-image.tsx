import { areaPorSlug } from "@/lib/areas-exani";
import { imagenOg, TAMANO_OG } from "@/lib/imagen-og";

export const alt = "Área del EXANI-II: temario y pregunta resuelta";
export const size = TAMANO_OG;
export const contentType = "image/png";

export default async function Imagen({ params }: { params: Promise<{ slug: string }> }) {
  const a = areaPorSlug((await params).slug);
  if (!a) return imagenOg({ ceja: "Temario del EXANI-II", titulo: "Áreas y módulos del examen" });
  return imagenOg({ ceja: "Temario del EXANI-II", titulo: a.nombre, pie: `${a.reactivos} reactivos · Temario y pregunta resuelta` });
}
