import { describe, expect, it } from "vitest";
import { erroresParaExplicar, prioridadesMini } from "./prioridades-mini";

const area = (areaId: string, aciertos: number, peso: number, orden: number) => ({ areaId, nombre: areaId, aciertos, presentados: 3, peso, orden });

describe("prioridades del mini diagnóstico", () => {
  it("ordena por peso por fracción fallada y deja fuera las áreas sin errores", () => {
    const p = prioridadesMini([area("lectora", 1, 30, 1), area("redaccion", 1, 30, 2), area("pm", 3, 30, 3), area("modulo", 0, 24, 4)]);
    expect(p.map((x) => x.areaId)).toEqual(["modulo", "lectora", "redaccion"]);
    expect(p.map((x) => x.lugar)).toEqual([1, 2, 3]);
  });

  it("con todo correcto no hay prioridades", () => {
    expect(prioridadesMini([area("lectora", 3, 30, 1), area("pm", 3, 30, 2)])).toEqual([]);
  });

  it("en empate gana el área que más pesa", () => {
    const p = prioridadesMini([area("modulo", 2, 24, 1), area("pm", 2, 30, 2)]);
    expect(p[0].areaId).toBe("pm");
  });
});

describe("errores que se explican en el mini", () => {
  const f = (areaId: string, orden: number) => ({ areaId, orden });

  it("toma uno por área siguiendo las prioridades antes de repetir área", () => {
    const fallados = [f("pm", 7), f("lectora", 1), f("lectora", 2), f("modulo", 13)];
    const e = erroresParaExplicar(fallados, [{ areaId: "lectora" }, { areaId: "pm" }, { areaId: "modulo" }]);
    expect(e).toEqual([f("lectora", 1), f("pm", 7), f("modulo", 13)]);
  });

  it("si solo falló en un área, repite esa área", () => {
    const e = erroresParaExplicar([f("pm", 8), f("pm", 7), f("pm", 9), f("pm", 10)], [{ areaId: "pm" }], 3);
    expect(e).toEqual([f("pm", 7), f("pm", 8), f("pm", 9)]);
  });
});
