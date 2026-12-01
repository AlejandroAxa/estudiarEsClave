import type { Metadata, Viewport } from "next";
import { Anybody, Instrument_Serif, Red_Hat_Text } from "next/font/google";
import { cookies } from "next/headers";
import { Encabezado } from "@/components/encabezado";
import { Pie } from "@/components/pie";
import { Medidor } from "@/components/medidor";
import "katex/dist/katex.min.css";
import "./globals.css";
import { urlSitio } from "@/lib/sitio";

const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anybody", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const redhat = Red_Hat_Text({ subsets: ["latin"], variable: "--font-redhat", display: "swap" });

// Se arma en cada petición para leer el dominio y la verificación del servidor.
export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(urlSitio()),
    title: { default: "Estudiar es Clave · Simulador EXANI-II para la BUAP", template: "%s · Estudiar es Clave" },
    description:
      "Simulador del examen de admisión de la BUAP (EXANI-II del CENEVAL) y guía interactiva: diagnóstico por temas, dosis diaria de preguntas con la explicación de cada opción y tus 3 prioridades. Empieza gratis.",
    applicationName: "Estudiar es Clave",
    manifest: "/manifest.webmanifest",
    openGraph: { type: "website", locale: "es_MX", siteName: "Estudiar es Clave" },
    twitter: { card: "summary_large_image" },
    // Código de Google Search Console (método "etiqueta HTML"), si se usa en lugar del DNS.
    verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  };
}

export const viewport: Viewport = { themeColor: "#0B1D2E", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const tema = (await cookies()).get("eec_tema")?.value;
  return (
    <html lang="es-MX" data-tema={tema === "claro" || tema === "oscuro" ? tema : "sistema"} className={`${anybody.variable} ${redhat.variable} ${instrument.variable}`}>
      <body>
        <a href="#contenido" className="sr-only">
          Saltar al contenido
        </a>
        <Encabezado />
        <main id="contenido">{children}</main>
        <Pie />
        <Medidor />
      </body>
    </html>
  );
}
