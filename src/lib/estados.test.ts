import { describe, expect, it } from "vitest";
import { ESTADOS, OTRO_EXAMEN } from "./estados";

describe("estados", () => {
  it("los slugs no se repiten y cada estado tiene al menos una universidad", () => {
    expect(new Set(ESTADOS.map((e) => e.slug)).size).toBe(ESTADOS.length);
    for (const e of ESTADOS) expect(e.universidades.length).toBeGreaterThan(0);
  });

  it("cada universidad trae sitio y fuente con https", () => {
    for (const u of ESTADOS.flatMap((e) => e.universidades)) {
      expect(u.sitio).toMatch(/^https:\/\//);
      expect(u.fuente).toMatch(/^https:\/\//);
    }
  });

  it("una universidad con otro examen no aparece también como EXANI-II", () => {
    const conExani = new Set(ESTADOS.flatMap((e) => e.universidades.map((u) => u.siglas)));
    for (const o of OTRO_EXAMEN) expect(conExani.has(o.siglas)).toBe(false);
  });
});
