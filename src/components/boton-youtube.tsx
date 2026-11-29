import { YOUTUBE_URL } from "@/lib/redes";

/** Logotipo de YouTube en un solo color, para heredar el color del texto. */
export function IconoYouTube({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path fillRule="evenodd" d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  );
}

/** Enlace a nuestro YouTube. `variante="boton"` lo muestra como píldora. */
export function BotonYouTube({
  variante = "enlace",
  texto = "Síguenos en YouTube",
}: {
  variante?: "enlace" | "boton";
  texto?: string;
}) {
  return (
    <a
      href={YOUTUBE_URL}
      target="_blank"
      rel="noopener noreferrer me"
      className={variante === "boton" ? "tiktok-boton" : "tiktok-enlace"}
      aria-label={`${texto} (se abre en otra pestaña)`}
    >
      <IconoYouTube />
      <span>{texto}</span>
    </a>
  );
}
