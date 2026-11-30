/**
 * Prioridades del mini diagnóstico. Con 3 preguntas por área no hay datos
 * para medir subáreas, así que el orden va por área con la misma idea de R6:
 * lo que más pesa en el examen y más fallas va primero. Función pura.
 */

export interface AreaMini {
  areaId: string;
  nombre: string;
  aciertos: number;
  presentados: number;
  /** Reactivos que vale el área en el examen real (suma de sus subáreas). */
  peso: number;
  /** Orden de la taxonomía, para desempatar. */
  orden: number;
}

export interface PrioridadMini extends AreaMini {
  lugar: number;
  prioridad: number;
}

export function prioridadesMini(areas: AreaMini[], cuantas = 3): PrioridadMini[] {
  return areas
    .filter((a) => a.presentados > 0 && a.aciertos < a.presentados)
    .map((a) => ({ ...a, prioridad: (a.peso * (a.presentados - a.aciertos)) / a.presentados }))
    .sort((x, y) => y.prioridad - x.prioridad || y.peso - x.peso || x.aciertos / x.presentados - y.aciertos / y.presentados || x.orden - y.orden)
    .slice(0, cuantas)
    .map((a, i) => ({ ...a, lugar: i + 1 }));
}

/**
 * Elige hasta `cuantos` errores para explicar en el resultado del mini:
 * primero los de la prioridad 1, luego los de la 2 y así, y uno por área antes
 * de repetir área para que se vea más de un tipo de pregunta.
 */
export function erroresParaExplicar<T extends { areaId: string; orden: number }>(fallados: T[], prioridades: { areaId: string }[], cuantos = 3): T[] {
  const lugar = new Map(prioridades.map((p, i) => [p.areaId, i]));
  const rango = (x: T) => lugar.get(x.areaId) ?? prioridades.length;
  const ordenados = [...fallados].sort((a, b) => rango(a) - rango(b) || a.orden - b.orden);
  const elegidos: T[] = [];
  const areas = new Set<string>();
  for (const x of ordenados) {
    if (elegidos.length >= cuantos) break;
    if (!areas.has(x.areaId)) {
      elegidos.push(x);
      areas.add(x.areaId);
    }
  }
  for (const x of ordenados) {
    if (elegidos.length >= cuantos) break;
    if (!elegidos.includes(x)) elegidos.push(x);
  }
  return elegidos.sort((a, b) => rango(a) - rango(b) || a.orden - b.orden);
}
