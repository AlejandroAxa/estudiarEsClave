/**
 * Imagen de vista previa (1200×630) para las ligas que se comparten en
 * WhatsApp, Facebook o X. La usan los `opengraph-image.tsx` de cada sección.
 */
import { ImageResponse } from "next/og";

export const TAMANO_OG = { width: 1200, height: 630 };

export function imagenOg({ ceja, titulo, pie }: { ceja: string; titulo: string; pie?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", background: "#0b1d2e", color: "#ffffff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 100 100">
            <rect width="100" height="100" rx="22" fill="#003b5c" />
            <path d="M14 64H28L38 26L52 86L62 50H86" fill="none" stroke="#d4f1fb" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>Estudiar es Clave</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 30, color: "#00c5f4", fontWeight: 700, textTransform: "uppercase", letterSpacing: 2 }}>{ceja}</div>
          <div style={{ fontSize: titulo.length > 48 ? 60 : 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 1050 }}>{titulo}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28, color: "#d4f1fb" }}>
          <div>{pie ?? "Diagnóstico gratis · Preguntas con explicación"}</div>
          <div style={{ color: "#8fdcf5" }}>estudiaresclave.com</div>
        </div>
      </div>
    ),
    TAMANO_OG,
  );
}
