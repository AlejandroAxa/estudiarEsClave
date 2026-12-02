/**
 * Shorts de nuestro canal de YouTube, agrupados por área del EXANI-II.
 * Para agregar uno: copia el id de la liga (youtube.com/shorts/<id>) y ponle
 * el mismo título que tiene en el canal.
 */
export type Video = { id: string; titulo: string };

export const VIDEOS_POR_AREA: Record<string, Video[]> = {
  "redaccion-indirecta": [{ id: "OkRwZ0F1kn0", titulo: "Redacción indirecta" }],
  "pensamiento-matematico": [
    { id: "P6EqzAQOulc", titulo: "Regla de 3" },
    { id: "hnmRsqxJwak", titulo: "Regla de 3 inversa" },
    { id: "8MQob3B9_DI", titulo: "Razones y proporciones" },
    { id: "RJV1_fBr2AY", titulo: "Sucesiones" },
    { id: "Djw54Yq-8aA", titulo: "Ecuaciones con fracciones" },
    { id: "3L-_g3AudoM", titulo: "Sistemas de 2x2" },
  ],
};

export const videosDeArea = (slug: string): Video[] => VIDEOS_POR_AREA[slug] ?? [];
