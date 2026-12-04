/**
 * Universidades públicas que piden el EXANI-II del CENEVAL para entrar a
 * licenciatura, agrupadas por estado. Revisado en diciembre de 2026 con la
 * convocatoria oficial cuando estaba disponible y, si no, con el resumen de
 * Mextudia de la convocatoria 2026. Solo entran universidades donde la fuente
 * nombra el EXANI-II; las que usan otro examen van en OTRO_EXAMEN.
 */
export type Universidad = {
  siglas: string;
  nombre: string;
  /** Sitio oficial de la universidad. */
  sitio: string;
  /** Documento o página que dice que usa el EXANI-II. */
  fuente: string;
  /** Algo que conviene saber además del EXANI-II. */
  nota?: string;
};

export type Estado = { slug: string; nombre: string; universidades: Universidad[] };

const mextudia = (ruta: string) => `https://mextudia.com/convocatorias/${ruta}/`;

export const ESTADOS: Estado[] = [
  {
    slug: "aguascalientes",
    nombre: "Aguascalientes",
    universidades: [{ siglas: "UAA", nombre: "Universidad Autónoma de Aguascalientes", sitio: "https://www.uaa.mx", fuente: mextudia("uaa") }],
  },
  {
    slug: "baja-california-sur",
    nombre: "Baja California Sur",
    universidades: [{ siglas: "UABCS", nombre: "Universidad Autónoma de Baja California Sur", sitio: "https://www.uabcs.mx", fuente: mextudia("uabcs") }],
  },
  {
    slug: "campeche",
    nombre: "Campeche",
    universidades: [
      {
        siglas: "UACAM",
        nombre: "Universidad Autónoma de Campeche",
        sitio: "https://uacam.mx",
        fuente: mextudia("uacam"),
        nota: "Además del EXANI-II presentas un examen psicométrico.",
      },
    ],
  },
  {
    slug: "chiapas",
    nombre: "Chiapas",
    universidades: [
      {
        siglas: "UNICACH",
        nombre: "Universidad de Ciencias y Artes de Chiapas",
        sitio: "https://www.unicach.mx",
        fuente: "https://admision.unicach.mx/views/images/source/pdf/01-convo-presencial.pdf",
        nota: "El EXANI-II se pide para las licenciaturas presenciales.",
      },
    ],
  },
  {
    slug: "chihuahua",
    nombre: "Chihuahua",
    universidades: [{ siglas: "UACH", nombre: "Universidad Autónoma de Chihuahua", sitio: "https://uach.mx", fuente: mextudia("uach") }],
  },
  {
    slug: "colima",
    nombre: "Colima",
    universidades: [
      {
        siglas: "UCOL",
        nombre: "Universidad de Colima",
        sitio: "https://www.ucol.mx",
        fuente: mextudia("ucol"),
        nota: "Algunas carreras piden además una evaluación disciplinaria propia.",
      },
    ],
  },
  {
    slug: "durango",
    nombre: "Durango",
    universidades: [{ siglas: "UJED", nombre: "Universidad Juárez del Estado de Durango", sitio: "https://www.ujed.mx", fuente: mextudia("ujed") }],
  },
  {
    slug: "estado-de-mexico",
    nombre: "Estado de México",
    universidades: [
      {
        siglas: "UAEMéx",
        nombre: "Universidad Autónoma del Estado de México",
        sitio: "https://www.uaemex.mx",
        fuente: "https://www.uaemex.mx/images/2026/aspirantes/ingreso/ConvocatoriaNuevoIngresoEP26B.pdf",
        nota: "Algunas carreras suman exámenes internos al EXANI-II.",
      },
    ],
  },
  {
    slug: "guerrero",
    nombre: "Guerrero",
    universidades: [{ siglas: "UAGro", nombre: "Universidad Autónoma de Guerrero", sitio: "https://www.uagro.mx", fuente: mextudia("uagro") }],
  },
  {
    slug: "hidalgo",
    nombre: "Hidalgo",
    universidades: [
      {
        siglas: "UAEH",
        nombre: "Universidad Autónoma del Estado de Hidalgo",
        sitio: "https://www.uaeh.edu.mx",
        fuente: "https://www.uaeh.edu.mx/division_academica/guias/jd-26/guia-eel-exani-ii-linea.pdf",
        nota: "Para julio-diciembre de 2026 aplicó el EXANI-II. Su convocatoria de enero-junio de 2027 solo habla de «examen de admisión» y no nombra al CENEVAL, así que revisa cuál te toca.",
      },
    ],
  },
  {
    slug: "michoacan",
    nombre: "Michoacán",
    universidades: [{ siglas: "UMSNH", nombre: "Universidad Michoacana de San Nicolás de Hidalgo", sitio: "https://www.umich.mx", fuente: mextudia("umsnh") }],
  },
  {
    slug: "morelos",
    nombre: "Morelos",
    universidades: [{ siglas: "UAEM", nombre: "Universidad Autónoma del Estado de Morelos", sitio: "https://www.uaem.mx", fuente: mextudia("uaem") }],
  },
  {
    slug: "nayarit",
    nombre: "Nayarit",
    universidades: [
      {
        siglas: "UAN",
        nombre: "Universidad Autónoma de Nayarit",
        sitio: "https://www.uan.edu.mx",
        fuente: "https://admision.uan.mx/d/convocatorias/AdmisionUAN2026-Superior-1.pdf",
      },
    ],
  },
  {
    slug: "nuevo-leon",
    nombre: "Nuevo León",
    universidades: [{ siglas: "UANL", nombre: "Universidad Autónoma de Nuevo León", sitio: "https://www.uanl.mx", fuente: mextudia("uanl") }],
  },
  {
    slug: "puebla",
    nombre: "Puebla",
    universidades: [
      {
        siglas: "BUAP",
        nombre: "Benemérita Universidad Autónoma de Puebla",
        sitio: "https://www.buap.mx",
        fuente: "https://ceneval.edu.mx/benem-universidad-autonoma-de-puebla-exani/",
        nota: "Aplica una versión propia del EXANI-II con 190 preguntas (210 en Medicina).",
      },
    ],
  },
  {
    slug: "quintana-roo",
    nombre: "Quintana Roo",
    universidades: [{ siglas: "UQROO", nombre: "Universidad de Quintana Roo", sitio: "https://www.uqroo.mx", fuente: mextudia("uqroo") }],
  },
  {
    slug: "tabasco",
    nombre: "Tabasco",
    universidades: [{ siglas: "UJAT", nombre: "Universidad Juárez Autónoma de Tabasco", sitio: "https://www.ujat.mx", fuente: mextudia("ujat") }],
  },
  {
    slug: "tamaulipas",
    nombre: "Tamaulipas",
    universidades: [
      {
        siglas: "UAT",
        nombre: "Universidad Autónoma de Tamaulipas",
        sitio: "https://www.uat.edu.mx",
        fuente: mextudia("uat"),
        nota: "Además del EXANI-II hay un examen de conocimientos de la UAT.",
      },
    ],
  },
  {
    slug: "tlaxcala",
    nombre: "Tlaxcala",
    universidades: [
      { siglas: "UATx", nombre: "Universidad Autónoma de Tlaxcala", sitio: "https://www.uatx.mx", fuente: mextudia("convocatoria-uatx-guia-de-admision") },
    ],
  },
  {
    slug: "veracruz",
    nombre: "Veracruz",
    universidades: [
      {
        siglas: "UV",
        nombre: "Universidad Veracruzana",
        sitio: "https://www.uv.mx",
        fuente: mextudia("uv"),
        nota: "Su convocatoria lo llama «Examen de Ingreso» y usa las guías del CENEVAL. Algunas carreras de artes piden además un examen de habilidades.",
      },
    ],
  },
  {
    slug: "yucatan",
    nombre: "Yucatán",
    universidades: [
      {
        siglas: "UADY",
        nombre: "Universidad Autónoma de Yucatán",
        sitio: "https://www.uady.mx",
        fuente: "https://www.poresto.com/yucatan/merida/2026/6/3/mas-de-15-mil-jovenes-presentaran-el-exaniii-de-ingreso-a-licenciatura-de-la-uady.html",
      },
    ],
  },
  {
    slug: "zacatecas",
    nombre: "Zacatecas",
    universidades: [{ siglas: "UAZ", nombre: "Universidad Autónoma de Zacatecas", sitio: "https://www.uaz.edu.mx", fuente: mextudia("uaz") }],
  },
];

/** Universidades grandes que no usan el EXANI-II (para no mandar a nadie a estudiar el examen equivocado). */
export const OTRO_EXAMEN: { estado: string; siglas: string; examen: string; fuente: string }[] = [
  { estado: "Coahuila", siglas: "UAdeC", examen: "la PAA (Prueba de Aptitud Académica) del College Board", fuente: mextudia("uadec") },
  { estado: "Oaxaca", siglas: "UABJO", examen: "su propio Examen General de Ingreso (EGI)", fuente: mextudia("uabjo") },
  { estado: "Chiapas", siglas: "UNACH", examen: "su propio examen de admisión, en línea", fuente: "https://aspirantes.unach.mx/assets/files/convocatorias/2026_presencial.pdf" },
];

export const estadoPorSlug = (slug: string) => ESTADOS.find((e) => e.slug === slug);

/** Siglas de las universidades del estado, unidas para un título («UANL», «UNICACH y UNACH»). */
export const siglasDe = (e: Estado) => e.universidades.map((u) => u.siglas).join(", ");
