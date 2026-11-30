import { carreraPorSlug } from "@/lib/carreras";
import { imagenOg, TAMANO_OG } from "@/lib/imagen-og";

export const alt = "Examen de admisión de una carrera de la BUAP";
export const size = TAMANO_OG;
export const contentType = "image/png";

export default async function Imagen({ params }: { params: Promise<{ slug: string; carrera: string }> }) {
  const { slug, carrera } = await params;
  const c = carreraPorSlug(slug, carrera);
  if (!c) return imagenOg({ ceja: "Examen de admisión BUAP", titulo: "Carreras de la BUAP y su EXANI-II" });
  return imagenOg({ ceja: "Examen de admisión BUAP", titulo: `EXANI-II para ${c.nombre}`, pie: c.area.nombre });
}
