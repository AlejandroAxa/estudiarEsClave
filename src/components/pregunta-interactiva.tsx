"use client";

import { useState } from "react";
import type { Muestra } from "@/lib/areas-exani";

const LETRAS = ["A", "B", "C", "D"];

/** Una pregunta de práctica que se contesta en la página: eliges y ves el porqué de cada opción. */
export function PreguntaInteractiva({ area, muestra }: { area: string; muestra: Muestra }) {
  const [elegida, setElegida] = useState<number | null>(null);
  const contestada = elegida !== null;
  const acerto = contestada && muestra.opciones[elegida]?.correcta;
  return (
    <article className="al-tarjeta pila al-pregunta">
      <span className="al-num">{area}</span>
      {muestra.contexto && <blockquote className="contexto">{muestra.contexto}</blockquote>}
      <p className="pregunta">{muestra.enunciado}</p>
      <ol className="opciones">
        {muestra.opciones.map((o, i) => {
          const estado = !contestada ? "" : o.correcta ? " correcta" : i === elegida ? " incorrecta" : "";
          return (
            <li key={o.texto}>
              <button
                type="button"
                className={`opcion${estado}`}
                onClick={() => setElegida(i)}
                disabled={contestada}
                aria-pressed={elegida === i}
              >
                <span className="burbuja" aria-hidden>
                  {LETRAS.at(i)}
                </span>
                <span>
                  {o.texto}
                  {contestada && <span className="porque">{o.porque}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      {contestada ? (
        <div className="porque" role="status">
          <b>{acerto ? "¡Correcta! " : "Casi. "}</b>
          {muestra.explicacion}{" "}
          <button type="button" className="enlace-boton" onClick={() => setElegida(null)}>
            Intentar otra vez
          </button>
        </div>
      ) : (
        <p className="porque">Elige una opción para ver por qué es correcta o no.</p>
      )}
    </article>
  );
}
