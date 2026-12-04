import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Usamos el modelo de caché clásico (sin Cache Components): casi todas las
  // pantallas dependen de la sesión del alumno y se renderizan por petición.
  cacheComponents: false,
  poweredByHeader: false,
  serverExternalPackages: ["@electric-sql/pglite", "ioredis"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Versión en Markdown de las páginas públicas: /guia.md, /areas/fisica.md, /index.md.
  async rewrites() {
    // Antes de las páginas: si no, /areas/fisica.md caería en /areas/[slug].
    return { beforeFiles: [{ source: "/:ruta(.+)\\.md", destination: "/md/:ruta" }], afterFiles: [], fallback: [] };
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};

export default nextConfig;
