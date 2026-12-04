/**
 * Una foto con licencia libre de la universidad de cada estado, tomada de
 * Wikimedia Commons. El crédito (autor, licencia y página del archivo) se
 * muestra debajo de la foto, como piden las licencias Creative Commons.
 * Morelos, Baja California Sur y Nayarit no tienen foto libre adecuada.
 */
export type FotoLibre = {
  src: string;
  ancho: number;
  alto: number;
  /** Qué se ve, para el texto alternativo y el rótulo. */
  lugar: string;
  autor: string;
  licencia: string;
  licenciaUrl: string;
  /** Página del archivo en Wikimedia Commons. */
  origen: string;
};

const FOTOS: Record<string, FotoLibre> = {
  "aguascalientes": { src: "/imagenes/estados/aguascalientes.webp", ancho: 1600, alto: 1200, lugar: "Jacarandas en Ciudad Universitaria, UAA", autor: "Luisalvaz", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", origen: "https://commons.wikimedia.org/wiki/File:Jacarandas_en_la_Universidad_Aut%C3%B3noma_de_Aguascalientes_08.JPG" },
  "campeche": { src: "/imagenes/estados/campeche.webp", ancho: 1600, alto: 900, lugar: "Rectoría de la UACAM, Campeche", autor: "UACAM", licencia: "CC BY 3.0", licenciaUrl: "https://creativecommons.org/licenses/by/3.0", origen: "https://commons.wikimedia.org/wiki/File:Rectoria_y_monumento.jpg" },
  "chiapas": { src: "/imagenes/estados/chiapas.webp", ancho: 1600, alto: 1202, lugar: "Campus Tonalá de la UNICACH", autor: "Ferdinandvs", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", origen: "https://commons.wikimedia.org/wiki/File:UNICACH_-_Campus_Tonal%C3%A1.jpg" },
  "chihuahua": { src: "/imagenes/estados/chihuahua.webp", ancho: 1600, alto: 1200, lugar: "Quinta Gameros, centro cultural de la UACH", autor: "Armando185", licencia: "CC BY-SA 3.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0", origen: "https://commons.wikimedia.org/wiki/File:Museo_Quinta_Gameros_01.jpg" },
  "colima": { src: "/imagenes/estados/colima.webp", ancho: 1600, alto: 1200, lugar: "Facultad de Derecho, Universidad de Colima", autor: "Yaomautzin Ohtokani Olvera Lara", licencia: "CC BY-SA 3.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0", origen: "https://commons.wikimedia.org/wiki/File:FacDerecho.JPG" },
  "durango": { src: "/imagenes/estados/durango.webp", ancho: 1600, alto: 2390, lugar: "Edificio Central de la UJED, Durango", autor: "Thelmadatter", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", origen: "https://commons.wikimedia.org/wiki/File:FundadoresDurango009.jpg" },
  "estado-de-mexico": { src: "/imagenes/estados/estado-de-mexico.webp", ancho: 1600, alto: 1200, lugar: "Edificio de Rectoría de la UAEMéx, Toluca", autor: "DimidioV", licencia: "CC BY 4.0", licenciaUrl: "https://creativecommons.org/licenses/by/4.0", origen: "https://commons.wikimedia.org/wiki/File:Rector%C3%ADa_UAEM%C3%A9x_abril_2026_-_Fachada_Principal_(01).jpg" },
  "guerrero": { src: "/imagenes/estados/guerrero.webp", ancho: 1280, alto: 958, lugar: "Facultad de Lenguas Extranjeras, UAGro", autor: "KevinLPN", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es", origen: "https://commons.wikimedia.org/wiki/File:Fleuagro.jpg" },
  "hidalgo": { src: "/imagenes/estados/hidalgo.webp", ancho: 1600, alto: 1200, lugar: "Edificio Central de la UAEH, Pachuca", autor: "RubeHM", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", origen: "https://commons.wikimedia.org/wiki/File:Edificio_central_UAEH,_Pachuca._006.jpg" },
  "michoacan": { src: "/imagenes/estados/michoacan.webp", ancho: 1600, alto: 1200, lugar: "Colegio de San Nicolás de Hidalgo, UMSNH, Morelia", autor: "Isaacvp", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", origen: "https://commons.wikimedia.org/wiki/File:Exterior_del_Colegio_de_San_Nicol%C3%A1s_de_Hidalgo_en_Morelia,_Michoac%C3%A1n_01.jpg" },
  "nuevo-leon": { src: "/imagenes/estados/nuevo-leon.webp", ancho: 1600, alto: 1200, lugar: "Torre de Rectoría de la UANL", autor: "Davidmejoradas", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", origen: "https://commons.wikimedia.org/wiki/File:Torre_Rectoria_UANL_(2023).jpg" },
  "puebla": { src: "/imagenes/estados/puebla.webp", ancho: 1600, alto: 1071, lugar: "Edificio Carolino de la BUAP, Puebla", autor: "AlejandroLinaresGarcia", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es", origen: "https://commons.wikimedia.org/wiki/File:UAPCentroPuebla.JPG" },
  "quintana-roo": { src: "/imagenes/estados/quintana-roo.webp", ancho: 960, alto: 644, lugar: "Edificio principal de la UQROO", autor: "UQROO", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", origen: "https://commons.wikimedia.org/wiki/File:Edificio_principal_de_la_UQROO.jpg" },
  "tabasco": { src: "/imagenes/estados/tabasco.webp", ancho: 1600, alto: 1200, lugar: "Rectoría de la UJAT, Villahermosa", autor: "Alfonsobouchot", licencia: "dominio público", licenciaUrl: "", origen: "https://commons.wikimedia.org/wiki/File:UJAT_Rector%C3%ADa.jpg" },
  "tamaulipas": { src: "/imagenes/estados/tamaulipas.webp", ancho: 1500, alto: 896, lugar: "Acceso principal de la UAT", autor: "slice", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", origen: "https://commons.wikimedia.org/wiki/File:Acceso_principal_a_las_instalaciones_de_la_UAT.jpg" },
  "tlaxcala": { src: "/imagenes/estados/tlaxcala.webp", ancho: 1600, alto: 899, lugar: "Rectoría de la UATx, Tlaxcala", autor: "Isaacvp", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", origen: "https://commons.wikimedia.org/wiki/File:Rector%C3%ADa_de_la_Universidad_Aut%C3%B3noma_de_Tlaxcala.jpg" },
  "veracruz": { src: "/imagenes/estados/veracruz.webp", ancho: 1600, alto: 1065, lugar: "USBI Xalapa, Universidad Veracruzana", autor: "Ariel Venancio Rodríguez", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", origen: "https://commons.wikimedia.org/wiki/File:Uxal.jpg" },
  "yucatan": { src: "/imagenes/estados/yucatan.webp", ancho: 1600, alto: 1218, lugar: "Universidad Autónoma de Yucatán, Mérida", autor: "Sharon Hahn Darlin", licencia: "CC BY 2.0", licenciaUrl: "https://creativecommons.org/licenses/by/2.0", origen: "https://commons.wikimedia.org/wiki/File:Universidad_Aut%C3%B3noma_de_Yucat%C3%A1n,_Merida,_Yucatan,_Mexico-_Marzo_2021.jpg" },
  "zacatecas": { src: "/imagenes/estados/zacatecas.webp", ancho: 1600, alto: 1200, lugar: "Rectoría de la UAZ, Zacatecas", autor: "Luisalvaz", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", origen: "https://commons.wikimedia.org/wiki/File:Rector%C3%ADa_de_la_Universidad_Aut%C3%B3noma_de_Zacatecas_01.jpg" },
};

export function fotoDe(slug: string): FotoLibre | undefined {
  return FOTOS[slug];
}
