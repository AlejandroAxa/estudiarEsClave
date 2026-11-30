import Image from "next/image";

/** Foto a todo lo ancho de la Arena BUAP, para las páginas de entrada. */
export function FotoArena({
  texto = "Ahí es a donde vas. Practica hoy para llegar al examen sabiendo qué te toca estudiar.",
}: {
  texto?: string;
}) {
  return (
    <figure className="foto-arena">
      <Image
        src="/imagenes/arena-buap.webp"
        alt="Fachada de la Arena BUAP: un edificio circular con celosía blanca, letras grandes de ARENA BUAP y pasto al frente bajo un cielo azul"
        width={1500}
        height={1000}
        sizes="100vw"
      />
      <figcaption className="wrap">
        <span className="foto-arena-etiqueta">_tu_meta</span>
        <span>
          {texto} Estudiar es Clave es un simulador independiente: no está
          afiliado a la BUAP ni al CENEVAL.
        </span>
      </figcaption>
    </figure>
  );
}
