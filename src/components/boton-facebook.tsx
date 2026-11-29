import { FACEBOOK_URL } from "@/lib/redes";

/** Logotipo de Facebook en un solo color, para heredar el color del texto. */
export function IconoFacebook({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

/** Enlace a nuestro Facebook. `variante="boton"` lo muestra como píldora. */
export function BotonFacebook({
  variante = "enlace",
  texto = "Síguenos en Facebook",
}: {
  variante?: "enlace" | "boton";
  texto?: string;
}) {
  return (
    <a
      href={FACEBOOK_URL}
      target="_blank"
      rel="noopener noreferrer me"
      className={variante === "boton" ? "tiktok-boton" : "tiktok-enlace"}
      aria-label={`${texto} (se abre en otra pestaña)`}
    >
      <IconoFacebook />
      <span>{texto}</span>
    </a>
  );
}
