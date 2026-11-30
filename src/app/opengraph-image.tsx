import { imagenOg, TAMANO_OG } from "@/lib/imagen-og";

export const alt = "Estudiar es Clave: simulador del EXANI-II para el examen de admisión de la BUAP";
export const size = TAMANO_OG;
export const contentType = "image/png";

export default function Imagen() {
  return imagenOg({ ceja: "Examen de admisión BUAP", titulo: "Simulador del EXANI-II que te dice qué estudiar primero" });
}
