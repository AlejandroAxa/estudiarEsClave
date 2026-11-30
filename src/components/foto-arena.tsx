import Image from "next/image";

/** Foto a todo lo ancho de la Arena BUAP, para las páginas de entrada. */
export function FotoArena() {
  return (
    <figure className="foto-arena">
      <Image
        src="/imagenes/arena-buap.webp"
        alt="Fachada de la Arena BUAP: un edificio circular con celosía blanca, letras grandes de ARENA BUAP y pasto al frente bajo un cielo azul"
        width={1500}
        height={1000}
        sizes="100vw"
      />
    </figure>
  );
}
