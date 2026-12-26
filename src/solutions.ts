import {
  Award,
  Brush,
  Clock,
  Gem,
  HeartHandshake,
  Layers,
  MessageCircle,
  Package,
  Repeat,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ *
 *  Las 3 Soluciones: lo que el cliente gana al trabajar con Poly.
 *
 *  Cada una tiene su tarjeta en el inicio y su propia página en
 *  /soluciones/<slug>. El texto es fijo acá, a propósito; desde el
 *  panel sólo se cambian las fotos (portada + galería de la página),
 *  en el casillero "solucion-<key>" (ver poly-studio/structure.ts).
 *
 *  `images` son las fotos de respaldo mientras el panel no tenga
 *  fotos propias para esa solución.
 * ------------------------------------------------------------------ */

export type Solution = {
  key: string;
  slug: string;
  icon: LucideIcon;
  tag: string;
  title: string;
  /** Texto corto de la tarjeta del inicio. */
  desc: string;
  /** Bajada de la página. */
  lead: string;
  highlights: { icon: LucideIcon; title: string; text: string }[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  /** Pie de foto de cada imagen de la galería, en orden. */
  captions: string[];
  images: string[];
};

const d = (name: string) => `/dummy/${name}.jpg`;

export const SOLUTIONS: Solution[] = [
  {
    key: "marca-exclusiva",
    slug: "marca-exclusiva",
    icon: Gem,
    tag: "Diseño propio",
    title: "Vuelve tu marca exclusiva",
    desc: "Botones, placas y etiquetas con tu logo, tu forma y tu color. Moldes hechos sólo para ti: piezas que ninguna otra marca puede tener.",
    lead: "Convertimos tu logo en una pieza física que sólo tu marca tiene. Diseñamos el molde desde cero, a tu medida, para que cada botón, placa o etiqueta hable de ti y no de un catálogo genérico.",
    highlights: [
      {
        icon: Brush,
        title: "Diseño desde tu idea",
        text: "Partimos de tu logo, un boceto o una referencia y lo llevamos a una pieza fabricable.",
      },
      {
        icon: Gem,
        title: "Molde exclusivo",
        text: "El molde de tu pieza se hace para tu marca. Nadie más sale a la calle con tu detalle.",
      },
      {
        icon: Layers,
        title: "Metal, goma o cuero",
        text: "Elige el material, el color y el acabado que mejor representen a tu marca.",
      },
      {
        icon: ShieldCheck,
        title: "Muestra antes de producir",
        text: "Te entregamos una muestra física para aprobar antes de fabricar el pedido.",
      },
    ],
    stepsTitle: "Cómo trabajamos tu pieza",
    steps: [
      { title: "Nos envías tu idea", text: "Logo, boceto o referencia, por WhatsApp o correo." },
      { title: "Diseñamos la pieza", text: "Definimos forma, medida, material y acabado contigo." },
      { title: "Apruebas la muestra", text: "La tienes en la mano antes de decidir." },
      { title: "Producimos y entregamos", text: "En series pequeñas o grandes volúmenes." },
    ],
    captions: [
      "Botón metálico con logo en relieve",
      "Etiqueta de cuero grabada",
      "Parche de goma a todo color",
      "Placa metálica personalizada",
      "Etiqueta de cuero para jean",
    ],
    images: [d("metal-01"), d("cuero-01"), d("goma-05"), d("metal-03"), d("cuero-05")],
  },
  {
    key: "postventa",
    slug: "postventa",
    icon: HeartHandshake,
    tag: "Post-venta",
    title: "Contigo después de la entrega",
    desc: "Guardamos tu molde y tu acabado para que cada reposición salga idéntica. Te asesoramos en tus próximas colecciones y respondemos rápido si algo necesita ajuste.",
    lead: "La relación no termina cuando recibes tu pedido. Cuidamos tu molde, recordamos cada detalle de tu pieza y estamos a un mensaje de distancia para la próxima producción.",
    highlights: [
      {
        icon: Package,
        title: "Tu molde, guardado",
        text: "Conservamos tu molde y la ficha de tu pieza: medida, material y acabado.",
      },
      {
        icon: Repeat,
        title: "Reposiciones idénticas",
        text: "Cada nuevo pedido sale igual al anterior, sin volver a empezar de cero.",
      },
      {
        icon: Sparkles,
        title: "Asesoría para tus colecciones",
        text: "Te ayudamos a adaptar tus piezas a nuevas temporadas, colores o prendas.",
      },
      {
        icon: MessageCircle,
        title: "Respuesta rápida",
        text: "Escríbenos por WhatsApp: respondemos en el día y resolvemos cualquier ajuste.",
      },
    ],
    stepsTitle: "Después de tu primer pedido",
    steps: [
      { title: "Recibes tu pedido", text: "Revisado pieza por pieza antes de despachar." },
      { title: "Guardamos tu ficha", text: "Molde, medidas y acabado quedan registrados." },
      { title: "Pides la reposición", text: "Un mensaje basta: ya sabemos cómo es tu pieza." },
      { title: "La producimos igual", text: "Misma calidad, mismo acabado, sin sorpresas." },
    ],
    captions: [
      "Botones listos para reposición",
      "Parches de goma en producción",
      "Etiquetas de cuero de una nueva colección",
      "Control de calidad pieza por pieza",
      "Piezas listas para despachar",
    ],
    images: [d("metal-05"), d("goma-07"), d("cuero-06"), d("metal-09"), d("goma-10")],
  },
  {
    key: "valor-producto",
    slug: "valor-producto",
    icon: TrendingUp,
    tag: "Valor percibido",
    title: "Multiplica el valor de tus productos",
    desc: "Un buen detalle se nota y se paga. Acabados de calidad que hacen que tu prenda se vea premium y justifique un mejor precio.",
    lead: "Un botón grabado, una placa bien terminada o una etiqueta de cuero cambian cómo se percibe una prenda. Son los detalles que el cliente toca, y los que justifican un mejor precio.",
    highlights: [
      {
        icon: Award,
        title: "Se percibe premium",
        text: "Un detalle de marca bien hecho eleva toda la prenda a los ojos de tu cliente.",
      },
      {
        icon: Sparkles,
        title: "Cuenta tu historia",
        text: "Tu logo presente en cada botón, etiqueta y cierre refuerza tu identidad.",
      },
      {
        icon: Clock,
        title: "Acabados que duran",
        text: "Piezas pensadas para el uso diario y el lavado, que se ven bien por más tiempo.",
      },
      {
        icon: Layers,
        title: "Coherencia en toda la línea",
        text: "El mismo nivel de detalle en todas tus prendas y productos.",
      },
    ],
    stepsTitle: "Cómo sumamos valor",
    steps: [
      { title: "Elegimos el material", text: "Metal, goma o cuero según la prenda y el uso." },
      { title: "Definimos el acabado", text: "Color, textura y relieve que acompañen tu marca." },
      { title: "Cuidamos cada pieza", text: "Control de calidad antes de despachar." },
      { title: "Tu prenda vale más", text: "Un producto que se ve y se siente de marca." },
    ],
    captions: [
      "Acabado metálico con brillo",
      "Cuero grabado que envejece con la prenda",
      "Goma en alto relieve",
      "Detalle metálico para denim",
      "Etiqueta de cuero premium",
    ],
    images: [d("metal-02"), d("cuero-02"), d("goma-02"), d("metal-06"), d("cuero-08")],
  },
];

export const solutionPath = (s: Solution) => `/soluciones/${s.slug}`;

export const findSolution = (path: string) =>
  SOLUTIONS.find((s) => path.replace(/\/+$/, "") === solutionPath(s));
