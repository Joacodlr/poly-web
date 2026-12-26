/* ------------------------------------------------------------------ *
 *  MANUFACTURAS POLY — modelo de datos
 *
 *  El sitio es una GALERÍA de piezas, no un catálogo con ficha técnica
 *  ni una estructura de productos navegable. A propósito: la empresa
 *  no quiere que el sitio funcione como un mapa de su catálogo para
 *  la competencia. Se muestra valor ("esto podemos hacer por tu
 *  marca"), no estructura ("estas son nuestras N familias, con estas
 *  subcategorías y estos códigos exactos").
 *
 *  Las piezas se filtran sólo por material (Goma, Cuero, Metal): tres
 *  pestañas amplias, sin subcategorías ni conteos por familia.
 *
 *  Todo lo técnico (código, acabado, medida) es OPCIONAL y de uso
 *  interno: si el dueño lo completa, queda disponible en el panel
 *  para su propia referencia, pero el sitio público nunca lo muestra.
 * ------------------------------------------------------------------ */

/** WhatsApp Business: +51 998 180 781. Solo dígitos, con prefijo de país. */
export const WA = "51998180781";

export const CONTACT = {
  address: "Jr. Cajamarquilla 1126, Urb. Zárate — San Juan de Lurigancho, Lima",
  phone: "+51 1 715 8020",
  phoneHref: "tel:+5117158020",
  /** Mismo número que `WA`, para mostrarlo como segundo teléfono. */
  mobile: "+51 998 180 781",
  mobileHref: "tel:+51998180781",
  email: "info@mpsac.com.pe",
  hours: "Lun a Vie 8:30–18:00 · Sáb 9:00–13:00",
} as const;

/** Dibujo vectorial que se usa cuando una pieza todavía no tiene foto. */
export type Shape =
  | "generic"
  | "button-jean"
  | "button-sew"
  | "button-shank"
  | "puller-metal"
  | "plate"
  | "rivet"
  | "patch"
  | "label-rubber"
  | "button-rubber"
  | "puller-plastic"
  | "label-leather"
  | "applique"
  | "swatch";

/** Los 3 materiales por los que se filtra la galería de productos. */
export const MATERIALS = [
  { key: "goma", label: "Goma" },
  { key: "cuero", label: "Cuero" },
  { key: "metal", label: "Metal" },
] as const;

export type Material = (typeof MATERIALS)[number]["key"];

export type Piece = {
  /** Clave única. El _id de Sanity, o el código en los datos de ejemplo. */
  id: string;
  name: string;
  desc: string;
  /** Foto subida al CMS. Si falta, se dibuja la pieza. */
  image?: { card: string; full: string; alt: string };
  shape?: Shape;
  /** Material de la pieza: define en qué pestaña de la galería aparece. */
  material?: Material;

  /**
   * Referencia interna, nunca se muestra en el sitio público. Sirve
   * para que el dueño identifique la pieza en planta o al cotizar
   * por teléfono, no para armar un catálogo navegable.
   */
  code?: string;
  finish?: string;
  size?: string;
};

/* -------------------------- piezas de ejemplo ------------------------- */

export const SEED_PIECES: Piece[] = [
  {
    id: "p1",
    material: "metal",
    name: "Botón jean troquelado",
    shape: "button-jean",
    finish: "Bronce envejecido",
    desc: "Botón de pie para denim, grabado a molde con tu marca. Fijación por remache, resiste lavado industrial.",
  },
  {
    id: "p2",
    material: "metal",
    name: "Botón jean escudo",
    shape: "button-jean",
    finish: "Antiguo",
    desc: "Cabeza abombada con relieve profundo. Ideal para denim rígido y prendas de trabajo.",
  },
  {
    id: "p3",
    material: "metal",
    name: "Botón cosido clásico",
    shape: "button-sew",
    finish: "Bronce mate",
    desc: "Botón cosido con logo perimetral grabado. Producción por millar, para camisería y jean liviano.",
  },
  {
    id: "p4",
    material: "metal",
    name: "Jalador metálico",
    shape: "puller-metal",
    finish: "Cobre pulido",
    desc: "Jalador para cierre con logo troquelado en ambas caras.",
  },
  {
    id: "p5",
    material: "metal",
    name: "Botón de pie pirámide",
    shape: "button-shank",
    finish: "Níquel",
    desc: "Cabeza piramidal y fijación por remache. Alto contraste sobre denim oscuro.",
  },
  {
    id: "p6",
    material: "metal",
    name: "Placa logo",
    shape: "plate",
    finish: "Bronce",
    desc: "Placa metálica para bolso o prenda, corte y grabado personalizado.",
  },
  {
    id: "p7",
    material: "metal",
    name: "Remache reforzado",
    shape: "rivet",
    finish: "Antiguo",
    desc: "Decorativo y de refuerzo para esquinas de bolsillo en jean.",
  },
  {
    id: "p8",
    material: "goma",
    name: "Parche goma relieve",
    shape: "patch",
    finish: "PVC 3D",
    desc: "Goma inyectada multicolor, alto relieve, con tu isotipo. Cosible o termoadhesivo.",
  },
  {
    id: "p9",
    material: "goma",
    name: "Etiqueta de goma",
    shape: "label-rubber",
    finish: "PVC flexible",
    desc: "Cosible, texto en bajo relieve. Colores a medida y tacto suave.",
  },
  {
    id: "p10",
    material: "goma",
    name: "Puller plástico",
    shape: "puller-plastic",
    finish: "PVC",
    desc: "Forma libre según tu diseño, con anilla metálica o cordón.",
  },
  {
    id: "p11",
    material: "cuero",
    name: "Etiqueta de cuero",
    shape: "label-leather",
    finish: "Cuero natural",
    desc: "Grabada al fuego, cosible, para jean y bolsos. Envejece con la prenda.",
  },
  {
    id: "p12",
    material: "cuero",
    name: "Aplique de cuero",
    shape: "applique",
    finish: "Cuero graso",
    desc: "Troquelado a medida para detalles de prenda premium.",
  },
  {
    id: "p13",
    material: "goma",
    name: "Botón de goma",
    shape: "button-rubber",
    finish: "PVC",
    desc: "Botón inyectado en goma con logo en relieve. Colores a medida.",
  },
  {
    id: "p14",
    material: "cuero",
    name: "Muestrario de cuero",
    shape: "swatch",
    finish: "Cuero natural",
    desc: "Distintos tonos y texturas de cuero para elegir el acabado de tu etiqueta.",
  },
];

/** Rubros a los que abastecemos — tira animada del hero. */
export const SECTORS = [
  "Denim",
  "Camisería",
  "Calzado",
  "Marroquinería",
  "Uniformes",
  "Ropa deportiva",
  "Merchandising",
  "Ropa infantil",
] as const;
