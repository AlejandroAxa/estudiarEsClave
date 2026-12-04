import { describe, expect, it } from "vitest";
import { carreraDeSede, SEDES } from "./sedes";

describe("sedes", () => {
  it("cada carrera de una sede está en el catálogo, salvo las que no tienen área en la oferta", () => {
    const sinArea = SEDES.flatMap((s) => s.carreras).filter((c) => !carreraDeSede(c).area);
    expect([...new Set(sinArea)]).toEqual(["Gestión Territorial e Identidad Biocultural"]);
  });

  it("los slugs no se repiten", () => {
    expect(new Set(SEDES.map((s) => s.slug)).size).toBe(SEDES.length);
  });
});
