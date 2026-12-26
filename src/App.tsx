import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Factory,
  Images,
  Layers,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Ruler,
  Send,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  X,
} from "lucide-react";

import { CONTACT, MATERIALS, SECTORS, WA } from "./data";
import type { Material, Piece } from "./data";
import { IconWA, Logo, PieceVisual } from "./visuals";
import { Btn, CountUp, Eyebrow, Field, Reveal } from "./ui";
import { useRevealOnScroll } from "./hooks";
import { useGallery } from "./lib/useGallery";
import type { CatalogStatus } from "./lib/useGallery";
import { useSolutionImages } from "./lib/useSolutionImages";
import type { SolutionImages } from "./lib/sanity";
import { linkTo, navigate, usePath } from "./lib/router";
import { SOLUTIONS, findSolution, solutionPath } from "./solutions";
import { SolutionPage } from "./SolutionPage";
import {
  ContactError,
  LIMITS,
  contactEnabled,
  sendContact,
  turnstileEnabled,
  validate,
} from "./lib/contact";
import type { ContactData } from "./lib/contact";
import { Turnstile } from "./lib/Turnstile";

/* ------------------------------------------------------------------ *
 *  MANUFACTURAS POLY — sitio de soluciones
 *
 *  Hero con vitrina giratoria de 5 piezas, 3 "Soluciones" (lo que el
 *  cliente gana con nosotros), un banner hacia Productos, y una galería
 *  tipo carrete de fotos filtrada por material: Goma, Cuero, Metal.
 * ------------------------------------------------------------------ */

const waHref = (piece?: Piece) =>
  `https://wa.me/${WA}?text=` +
  encodeURIComponent(
    piece
      ? `Hola Manufacturas Poly, me interesa "${piece.name}". ¿Me pueden enviar información y cotización?`
      : "Hola Manufacturas Poly, quisiera cotizar un pedido.",
  );


export default function App() {
  const { pieces, status } = useGallery();
  const [active, setActive] = useState<Piece | null>(null);
  const [menu, setMenu] = useState(false);
  const path = usePath();
  const solution = findSolution(path);
  const solutionImages = useSolutionImages();
  /** Sección a la que hay que bajar después de volver al inicio. */
  const pending = useRef<string | null>(null);

  useRevealOnScroll();

  /* Al cambiar de página: título, y arriba de todo (o a la sección
     pendiente si se pidió una desde otra página). */
  useEffect(() => {
    document.title = solution
      ? `${solution.title} · Manufacturas Poly`
      : "Manufacturas Poly · Botones, placas y etiquetas para tu marca";
    const id = pending.current;
    pending.current = null;
    if (id) {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })),
      );
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [path, solution]);

  /* Bloquea el scroll de fondo mientras hay una capa abierta. */
  useEffect(() => {
    const open = menu || active !== null;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu, active]);

  const goto = (id: string) => {
    setMenu(false);
    if (solution) {
      pending.current = id;
      navigate("/");
      return;
    }
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
  };

  return (
    <div className="font-body text-ink">
      <a
        href="#soluciones"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-display focus:font-semibold focus:text-carbon"
      >
        Saltar a soluciones
      </a>

      <Header menu={menu} setMenu={setMenu} goto={goto} />

      <main id="top">
        {solution ? (
          <SolutionPage
            key={solution.key}
            solution={solution}
            images={solutionImages[solution.key]}
            goto={goto}
          />
        ) : (
          <>
            <Hero goto={goto} />
            <Capabilities />
            <Solutions
              images={solutionImages}
              pieces={pieces}
              status={status}
              onOpen={setActive}
              goto={goto}
            />
            <About />
            <Contact />
          </>
        )}
      </main>

      <Footer goto={goto} />

      {/* WhatsApp flotante */}
      <a
        href={waHref()}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir por WhatsApp"
        className="group fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,.7)] transition-transform duration-300 hover:scale-110 sm:bottom-7 sm:right-7"
      >
        <span className="anim-pulse-ring absolute inset-0 rounded-full bg-wa" aria-hidden="true" />
        <span className="relative z-10">
          <IconWA size={27} />
        </span>
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3.5 py-2 font-display text-[13px] font-semibold text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 sm:block">
          Cotiza tu pedido
        </span>
      </a>

      <CmsBadge status={status} count={pieces.length} />

      {active && <PieceModal piece={active} onClose={() => setActive(null)} />}
    </div>
  );
}

/* =============================== HEADER =============================== */

const NAV = [
  ["Inicio", "top"],
  ["Soluciones", "soluciones"],
  ["Productos", "productos"],
  ["Nosotros", "nosotros"],
  ["Contacto", "contacto"],
] as const;

function Header({
  menu,
  setMenu,
  goto,
}: {
  menu: boolean;
  setMenu: (v: boolean) => void;
  goto: (id: string) => void;
}) {
  const [scrolled, setScrolled] = useState(false);

  /* Arriba la barra es transparente (el logo grande cuelga sobre el hero);
     al bajar se vuelve oscura y el logo se achica. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          scrolled || menu
            ? "border-white/10 bg-ink shadow-[0_4px_24px_-12px_rgba(0,0,0,.6)]"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          {/* Logo grande que "cuelga" de la barra al inicio y se achica
              al bajar. */}
          <button
            onClick={() => goto("top")}
            aria-label="Ir al inicio"
            className="relative z-10 shrink-0 self-start"
          >
            <Logo
              stamp
              className={`w-auto transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                scrolled ? "mt-2.5 h-[52px]" : "mt-3 h-[88px] sm:h-[110px] lg:h-[132px]"
              }`}
            />
          </button>

          <nav className="hidden items-center gap-0.5 text-white lg:flex">
            {NAV.map(([label, id]) => (
              <button
                key={id}
                onClick={() => goto(id)}
                className="nav-link rounded-lg px-3 py-2 font-display text-[15px] font-medium"
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={waHref()}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-wa px-5 py-2.5 font-display text-[14.5px] font-semibold text-white shadow-[0_8px_22px_-8px_rgba(37,211,102,.8)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:inline-flex"
            >
              <IconWA size={17} /> Cotizar
            </a>
            <button
              className="rounded-xl p-2.5 text-white transition-colors hover:bg-white/10 lg:hidden"
              onClick={() => setMenu(!menu)}
              aria-label={menu ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menu}
            >
              {menu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil */}
      <div className={`fixed inset-0 z-40 lg:hidden ${menu ? "" : "pointer-events-none"}`} aria-hidden={!menu}>
        <div
          className={`absolute inset-0 bg-ink/60 transition-opacity duration-400 ${menu ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMenu(false)}
        />
        <div
          className={`absolute inset-x-0 top-[72px] max-h-[calc(100dvh-72px)] origin-top overflow-y-auto rounded-b-3xl border-b border-white/10 bg-ink p-5 shadow-lift transition-all duration-400 ease-[cubic-bezier(.22,1,.36,1)] ${
            menu ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          }`}
        >
          <nav className="flex flex-col">
            {NAV.map(([label, id]) => (
              <button
                key={id}
                onClick={() => goto(id)}
                className="flex items-center justify-between border-b border-white/10 py-3.5 text-left font-display text-lg font-semibold text-white last:border-0"
              >
                {label}
                <ArrowRight size={17} className="text-steel-2" />
              </button>
            ))}
          </nav>
          <a
            href={waHref()}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-wa py-3.5 font-display font-semibold text-white"
          >
            <IconWA size={18} /> Cotizar por WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}

/* ================================ HERO ================================ */

function Hero({ goto }: { goto: (id: string) => void }) {
  return (
    <section className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden bg-ink pt-[72px] text-white lg:min-h-[88svh]">
      {/* Fondo */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_70%_20%,#152230_0%,#0a0f17_55%,#06090f_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_75%_45%,rgba(79,179,255,.14),transparent_70%)]" />
        {/* Emblema gigante de marca de agua, saliendo por la derecha. */}
        <Logo
          variant="mark"
          className="absolute -right-[18vw] top-1/2 h-[115%] w-auto -translate-y-1/2 opacity-[0.07] lg:-right-[6vw]"
        />
        <div className="grain absolute inset-0 opacity-50" />
      </div>

      {/* Titular */}
      <div className="shell grid flex-1 items-center gap-12 pb-16 pt-[104px] sm:pt-[124px] lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-20 lg:pt-[110px]">
        <div className="max-w-2xl">
          <Reveal>
            <p className="label-mono flex items-center gap-3 text-brass-hi">
              <span className="h-px w-8 bg-brass-hi/50" />
              Diseño y fabricación · desde 1989
            </p>
          </Reveal>

          <Reveal delay={110}>
            <h1 className="h-hero mt-6">
              Creamos los <span className="text-accent-hi">detalles</span>
              <br />
              que definen tu marca.
            </h1>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-7 max-w-lg text-[17.5px] leading-relaxed text-white/70">
              Botones, remaches, placas, accesorios en goma, cuero y marroquinería en general.
            </p>
          </Reveal>

          <Reveal delay={310}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Btn onClick={() => goto("soluciones")}>
                Ver soluciones <ArrowRight size={18} />
              </Btn>
              <Btn variant="ghost" href={waHref()}>
                <IconWA size={18} /> Cotiza por WhatsApp
              </Btn>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <HeroShowcase />
        </Reveal>
      </div>

      {/* Franja inferior: los datos duros, sin adornos */}
      <div className="relative border-t border-white/12 bg-ink/40 backdrop-blur-sm">
        <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-5 py-5 sm:py-6">
          <dl className="grid w-full grid-cols-3 gap-3 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-x-10 sm:gap-y-4">
            {[
              ["+35", "años de experiencia"],
              ["100%", "a tu medida"],
              ["100%", "fabricación propia"],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-2.5">
                <dt className="font-display text-[22px] font-bold leading-none tracking-tight text-white sm:text-[26px]">
                  {n}
                </dt>
                <dd className="text-[11.5px] leading-snug text-white/55 sm:text-[13px]">{l}</dd>
              </div>
            ))}
          </dl>

          <p className="hidden font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/35 lg:block">
            {SECTORS.slice(0, 5).join(" · ")}
          </p>

          <button
            onClick={() => goto("soluciones")}
            className="hidden font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-brass-hi sm:block lg:hidden"
          >
            Ver soluciones ↓
          </button>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- vitrina del hero --------------------------- */

/**
 * Cinco fotos que giran solas: la del centro al frente, la anterior y la
 * siguiente asomando a los costados. Sólo imágenes, sin marcos ni textos.
 * Son fotos de prueba (public/dummy): reemplazarlas por fotos reales.
 */
const SHOWCASE = [
  ["/dummy/metal-01.jpg", "Botón metálico"],
  ["/dummy/cuero-02.jpg", "Etiqueta de cuero"],
  ["/dummy/goma-01.jpg", "Parche de goma"],
  ["/dummy/metal-03.jpg", "Placa metálica"],
  ["/dummy/goma-03.jpg", "Etiqueta de goma"],
] as const;

const SLIDE_MS = 3500;

function HeroShowcase() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = SHOWCASE.length;

  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % n), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [i, paused, n]);

  /** Posición relativa a la activa: 0 centro, -1 izquierda, 1 derecha. */
  const rel = (k: number) => {
    let d = k - i;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  return (
    <div
      className="relative mx-auto h-[300px] w-full max-w-[540px] select-none sm:h-[380px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carrusel"
      aria-label="Algunas de nuestras piezas"
    >
      {SHOWCASE.map(([src, alt], k) => {
        const d = rel(k);
        const pos =
          d === 0
            ? "z-20 translate-x-0 scale-100 opacity-100"
            : d === -1
              ? "z-10 -translate-x-[58%] scale-[.7] opacity-40"
              : d === 1
                ? "z-10 translate-x-[58%] scale-[.7] opacity-40"
                : "z-0 translate-x-0 scale-50 opacity-0";
        return (
          <img
            key={src}
            src={src}
            alt={d === 0 ? alt : ""}
            aria-hidden={d !== 0}
            onClick={() => setI(k)}
            decoding="async"
            className={`absolute left-1/2 top-1/2 h-[260px] w-[260px] -ml-[130px] -mt-[130px] cursor-pointer rounded-[28px] object-cover shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)] transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:h-[330px] sm:w-[330px] sm:-ml-[165px] sm:-mt-[165px] ${pos}`}
          />
        );
      })}
    </div>
  );
}

/**
 * Aviso de estado del CMS. Sólo aparece en `npm run dev`; en producción
 * este componente no renderiza nada.
 */
function CmsBadge({ status, count }: { status: CatalogStatus; count: number }) {
  if (!import.meta.env.DEV) return null;

  const label = {
    demo: "CMS sin configurar · galería de ejemplo",
    loading: "CMS conectando…",
    live: `CMS conectado · ${count} piezas`,
    empty: "CMS conectado · sin piezas aún",
    error: "CMS con error · ver consola",
  }[status];

  const tone = {
    demo: "border-brass/40 bg-brass/15 text-brass",
    loading: "border-accent-hi/40 bg-accent-hi/15 text-accent",
    live: "border-wa/40 bg-wa/15 text-wa",
    empty: "border-accent-hi/40 bg-accent-hi/15 text-accent",
    error: "border-danger/40 bg-danger/15 text-danger",
  }[status];

  return (
    <p
      className={`fixed bottom-5 left-5 z-40 rounded-full border px-3 py-1.5 font-mono text-[10.5px] tracking-[0.06em] backdrop-blur ${tone}`}
    >
      {label}
    </p>
  );
}

/* ============================ CAPACIDADES ============================ */

const CAPS = [
  [Sparkles, "Desarrollamos tu diseño", "Del concepto a la pieza final"],
  [Factory, "Fabricación a tu medida", "Series pequeñas y grandes volúmenes"],
  [Ruler, "Muestras físicas", "Aprobación antes de producir"],
  [ShieldCheck, "Más de 35 años", "Diseño y fabricación · desde 1989"],
] as const;

function Capabilities() {
  return (
    <section className="bg-ink">
      <div className="shell grid grid-cols-2 lg:grid-cols-4">
        {CAPS.map(([Ic, t, d], i) => (
          <Reveal key={t} delay={i * 80}>
            <div
              className={`group flex h-full flex-col items-start gap-2.5 border-white/8 py-5 sm:flex-row sm:gap-3.5 sm:py-7 sm:pr-6 ${
                i % 2 ? "border-l pl-4 sm:pl-6" : "pr-4 sm:pl-0"
              } ${i >= 2 ? "border-t sm:border-t-0" : ""} ${i ? "lg:border-l lg:pl-6" : "lg:pl-0"}`}
            >
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-accent-hi/20 bg-accent-hi/10 text-accent-hi transition-all duration-300 group-hover:scale-110 group-hover:bg-accent-hi group-hover:text-ink">
                <Ic size={17} />
              </span>
              <span>
                <span className="block font-display text-[14px] font-semibold leading-snug text-white sm:text-[15px]">{t}</span>
                <span className="mt-1 block text-[12px] leading-snug text-steel-2 sm:text-[12.5px]">{d}</span>
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================== SOLUCIONES ============================== */


function Solutions({
  images,
  pieces,
  status,
  onOpen,
  goto,
}: {
  images: Record<string, SolutionImages>;
  pieces: Piece[];
  status: CatalogStatus;
  onOpen: (p: Piece) => void;
  goto: (id: string) => void;
}) {
  return (
    <>
      <section id="soluciones" className="relative isolate overflow-hidden bg-ink py-20 text-white lg:py-28">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_85%_0%,#152436,transparent_65%)]" />
          <div className="grain absolute inset-0" />
        </div>

        <div className="shell">
          <Reveal>
            <Eyebrow light>Lo que te ofrecemos</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h-section max-w-4xl">Más que piezas: lo que tu marca gana con nosotros.</h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-steel-2">
              Diseñamos, fabricamos y te acompañamos. Tres compromisos con cada cliente, desde el
              primer boceto hasta mucho después de la entrega.
            </p>
          </Reveal>

          {/* En el celular: carrusel horizontal que se desliza con el dedo. */}
          <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:mt-12 sm:grid sm:snap-none sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {SOLUTIONS.map((s, i) => (
              <Reveal key={s.key} delay={180 + i * 90} className="w-[84%] shrink-0 snap-start sm:w-auto">
                <a
                  {...linkTo(solutionPath(s))}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-carbon transition-all duration-500 hover:-translate-y-1 hover:border-accent-hi/30 hover:bg-carbon-2">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-accent-hi transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100"
                  />

                  <div className="spotlight tex-neutral relative h-40 overflow-hidden sm:h-48">
                    {(images[s.key]?.cover ?? s.images[0]) ? (
                      <img
                        src={images[s.key]?.cover ?? s.images[0]}
                        alt={s.title}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover brightness-95 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.08] group-hover:brightness-100"
                      />
                    ) : (
                      <div className="relative flex h-full w-full items-center justify-center">
                        <s.icon
                          size={48}
                          className="text-accent-hi/70 transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    )}
                    <span className="label-mono absolute left-4 top-4 rounded-full border border-white/15 bg-ink/60 px-3 py-1 text-[10px] text-accent-hi backdrop-blur">
                      {String(i + 1).padStart(2, "0")} · {s.tag}
                    </span>
                  </div>

                  <div className="relative flex flex-1 flex-col p-5 sm:p-7">
                    <h3 className="font-display text-[19px] font-bold leading-tight tracking-tight text-white sm:text-[22px]">
                      {s.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-steel-2 sm:mt-3 sm:text-[15px]">{s.desc}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 font-display text-[13.5px] font-semibold text-accent-hi transition-colors group-hover:text-white">
                      Conocer más
                      <ArrowRight size={15} className="arrow-go" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Banner hacia productos */}
          <Reveal delay={150}>
            <div className="relative isolate mt-8 overflow-hidden rounded-[28px] border border-white/10 bg-carbon px-6 py-8 sm:mt-10 sm:px-7 sm:py-9 lg:px-12 lg:py-11">
              <div className="absolute inset-0 -z-10" aria-hidden="true">
                <div className="absolute inset-0 bg-[radial-gradient(70%_120%_at_90%_10%,rgba(79,179,255,.25),transparent_65%)]" />
                <div className="grain absolute inset-0" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div>
                  <p className="label-mono text-accent-hi">¿Ya sabes lo que quieres?</p>
                  <h3 className="mt-3 font-display text-[28px] font-bold leading-tight tracking-tight text-white lg:text-[34px]">
                    Mira nuestros productos.
                  </h3>
                  <p className="mt-2 text-[15px] text-steel-2">Goma, cuero y metal: elige y cotiza.</p>
                </div>
                <Btn onClick={() => goto("productos")}>
                  Ver productos <ArrowRight size={18} />
                </Btn>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Gallery pieces={pieces} status={status} onOpen={onOpen} />
    </>
  );
}

/* ============================== PRODUCTOS ============================== */

/**
 * Fotos de prueba por material (public/dummy/<material>-NN.jpg) para
 * mostrar cómo se ve el carrete mientras no hay CMS con fotos reales.
 */
const DEMO_COUNT = 16;
const DEMO_NAMES: Record<Material, string> = {
  goma: "Pieza de goma",
  cuero: "Pieza de cuero",
  metal: "Pieza de metal",
};
const DEMO_PIECES: Piece[] = MATERIALS.flatMap((m) =>
  Array.from({ length: DEMO_COUNT }, (_, k) => {
    const src = `/dummy/${m.key}-${String(k + 1).padStart(2, "0")}.jpg`;
    const name = `${DEMO_NAMES[m.key]} ${k + 1}`;
    return {
      id: `demo-${m.key}-${k}`,
      material: m.key,
      name,
      desc: "Foto de ejemplo. Aquí irá la foto real del producto.",
      image: { card: src, full: src, alt: name },
    };
  }),
);

function Gallery({
  pieces,
  status,
  onOpen,
}: {
  pieces: Piece[];
  status: CatalogStatus;
  onOpen: (p: Piece) => void;
}) {
  const [mat, setMat] = useState<Material>("goma");

  /* Si un material todavía no tiene fotos reales en el panel (o el
     panel no responde), se ven las de ejemplo; en cuanto se sube la
     primera foto real de ese material, desaparecen. */
  const tiles = useMemo(() => {
    // Sin panel configurado (`demo`, p. ej. en Vercel) las piezas son los
    // dibujos de data.ts: se usan las fotos de ejemplo en su lugar.
    const real = status === "demo" ? [] : pieces.filter((p) => p.material === mat);
    if (real.length > 0 || status === "loading") return real;
    return DEMO_PIECES.filter((p) => p.material === mat);
  }, [pieces, status, mat]);

  return (
    <section id="productos" className="relative bg-ink pb-20 pt-20 text-white lg:pb-28 lg:pt-24">
      <div className="shell flex flex-wrap items-end justify-between gap-6 pb-8">
        <div>
          <Reveal>
            <Eyebrow light>Productos</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h-section">Nuestros productos</h2>
          </Reveal>
          <Reveal delay={130}>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-steel-2">
              Elige un material y toca cualquier foto para verla en grande.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div role="tablist" aria-label="Material" className="inline-flex rounded-full border border-white/12 bg-carbon p-1.5">
            {MATERIALS.map((m) => (
              <button
                key={m.key}
                role="tab"
                aria-selected={mat === m.key}
                onClick={() => setMat(m.key)}
                className={`rounded-full px-6 py-2.5 font-display text-[15px] font-semibold transition-all duration-300 ${
                  mat === m.key ? "bg-accent-hi text-ink shadow-[0_8px_20px_-8px_rgba(79,179,255,.7)]" : "text-steel-2 hover:text-white"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {status === "loading" && (
        <p className="shell flex items-center gap-2 py-10 font-mono text-[11.5px] uppercase tracking-[0.16em] text-steel-2">
          <Loader2 size={13} className="animate-spin" /> Cargando…
        </p>
      )}

      {/* Carrete: ancho completo, fotos cuadradas pegadas con 2px. */}
      <div key={mat} className="anim-fade grid grid-cols-3 gap-[2px] sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8">
        {tiles.map((p) => (
          <button
            key={p.id}
            onClick={() => onOpen(p)}
            aria-label={`Ver ${p.name} en grande`}
            className="group relative aspect-square overflow-hidden bg-carbon"
          >
            <PieceVisual piece={p} className="h-full w-full" padding="16%" />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 z-20 translate-y-full bg-gradient-to-t from-ink/90 to-transparent px-3 pb-2.5 pt-6 text-left font-display text-[12.5px] font-semibold text-white transition-transform duration-300 group-hover:translate-y-0">
              {p.name}
            </span>
          </button>
        ))}
      </div>

      {status !== "loading" && tiles.length === 0 && (
        <div className="shell">
          <div className="rounded-3xl border border-dashed border-white/15 bg-carbon py-20 text-center">
            {status === "error" ? (
              <TriangleAlert size={30} className="mx-auto text-danger/70" />
            ) : (
              <Images size={30} className="mx-auto text-steel-2/60" />
            )}
            <p className="mt-4 font-display text-lg font-semibold text-white">
              {status === "error" ? "No pudimos cargar los productos" : "Pronto subiremos fotos aquí"}
            </p>
            <p className="mx-auto mt-2 max-w-sm text-[14.5px] text-steel-2">
              Escríbenos por WhatsApp y te mandamos fotos de lo que estés buscando.
            </p>
            <Btn variant="wa" href={waHref()} className="mt-6">
              <IconWA size={18} /> Consultar por WhatsApp
            </Btn>
          </div>
        </div>
      )}
    </section>
  );
}

/* ============================== NOSOTROS ============================== */

const TILES = [
  [Factory, "Planta propia en SJL", "Producción y control bajo el mismo techo"],
  [Layers, "Múltiples técnicas", "Distintos procesos, un solo proveedor"],
  [Ruler, "Piezas a medida", "Tu diseño, tu color, tu medida"],
  [ShieldCheck, "Control de calidad", "Revisión pieza por pieza antes de despachar"],
] as const;

function About() {
  return (
    <section id="nosotros" className="relative isolate overflow-hidden bg-ink py-20 text-white lg:py-28">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_15%_0%,#152436,transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_95%_90%,rgba(79,179,255,.12),transparent_70%)]" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="shell grid items-center gap-10 sm:gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <Eyebrow light>Nosotros</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h-section">Más de 35 años haciendo el detalle que la ropa necesita.</h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-5 text-[15.5px] leading-relaxed text-steel-2 sm:mt-6 sm:text-[16.5px]">
              Diseñamos y fabricamos los componentes que le dan identidad a las prendas y productos
              de nuestros clientes. Cada proyecto empieza con una idea, un logo o una referencia, y
              termina en una pieza física, aprobada y lista para producir en el volumen que
              necesites.
            </p>
          </Reveal>
          <Reveal delay={210}>
            <p className="mt-4 text-[15.5px] leading-relaxed text-steel-2/80">
              Un equipo de profesionales asesora cada proyecto, con el respaldo de haber trabajado
              para marcas reconocidas del rubro.
            </p>
          </Reveal>

          <Reveal delay={280}>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {[
                { n: 35, suffix: "+", l: "años en el mercado" },
                { n: 100, suffix: "%", l: "fabricación propia" },
                { n: 100, suffix: "%", l: "a tu medida" },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="font-display text-[38px] font-bold leading-none tracking-tight text-accent-hi">
                    <CountUp to={s.n} />
                    {s.suffix}
                  </dt>
                  <dd className="mt-2 text-[13px] leading-snug text-steel-2">{s.l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {TILES.map(([Ic, t, d], i) => (
            <Reveal key={t} delay={i * 100}>
              <div className="glass-dark group flex h-full flex-col justify-between rounded-3xl p-4 transition-colors duration-400 hover:bg-white/10 sm:min-h-44 sm:p-6">
                <Ic size={25} className="text-accent-hi transition-transform duration-400 group-hover:scale-110" />
                <div className="mt-4 sm:mt-6">
                  <p className="font-display text-[14.5px] font-semibold leading-snug sm:text-[15.5px]">{t}</p>
                  <p className="mt-1.5 text-[12px] leading-snug text-steel-2 sm:text-[12.5px]">{d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================== CONTACTO ============================== */

function Contact() {
  return (
    <section
      id="contacto"
      className="relative isolate overflow-hidden border-t border-white/10 bg-ink py-20 text-white lg:py-28"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_15%_100%,#152436,transparent_65%)]" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="shell">
        <Reveal>
          <Eyebrow light>Contacto</Eyebrow>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="h-section mb-12 max-w-3xl">Cuéntanos qué necesitas</h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <ContactForm />
          </Reveal>

          <Reveal delay={120} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              <a
                href={waHref()}
                target="_blank"
                rel="noreferrer"
                className="lift group flex items-center gap-4 rounded-3xl bg-wa p-6 text-white shadow-card"
              >
                <IconWA size={30} />
                <span className="min-w-0">
                  <span className="block font-display text-[17.5px] font-bold">
                    Escríbenos por WhatsApp
                  </span>
                  <span className="block text-[13.5px] opacity-90">
                    Es la vía más rápida: respondemos en el día
                  </span>
                </span>
                <ArrowUpRight size={20} className="arrow-go ml-auto shrink-0" />
              </a>

              {(
                [
                  [MapPin, "Dirección", [[CONTACT.address, null]]],
                  [
                    Phone,
                    "Teléfono",
                    [
                      [CONTACT.phone, CONTACT.phoneHref],
                      [CONTACT.mobile, CONTACT.mobileHref],
                    ],
                  ],
                  [Mail, "Email", [[CONTACT.email, `mailto:${CONTACT.email}`]]],
                  [Clock, "Horario", [[CONTACT.hours, null]]],
                ] as const
              ).map(([Ic, t, lines]) => (
                <div key={t} className="group flex items-start gap-3.5 rounded-3xl border border-white/10 bg-carbon p-4 sm:gap-4 sm:p-5">
                  <span className="grid h-10 w-10 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-xl border border-accent-hi/20 bg-accent-hi/10 text-accent-hi">
                    <Ic size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="label-mono block text-steel-2">{t}</span>
                    {lines.map(([text, href]) =>
                      href ? (
                        <a
                          key={text}
                          href={href}
                          className="mt-1 block font-medium leading-snug text-white transition-colors hover:text-accent-hi"
                        >
                          {text}
                        </a>
                      ) : (
                        <span key={text} className="mt-1 block font-medium leading-snug text-white">
                          {text}
                        </span>
                      ),
                    )}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Ubicación de la planta */}
        <Reveal delay={100}>
          <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-carbon">
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
              <p className="flex items-center gap-2.5 font-display text-[15.5px] font-semibold text-white">
                <MapPin size={18} className="text-accent-hi" /> Nuestra planta en San Juan de Lurigancho
              </p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONTACT.address)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-[13.5px] font-semibold text-accent-hi transition-colors hover:text-white"
              >
                Cómo llegar <ArrowUpRight size={15} />
              </a>
            </div>
            <iframe
              title="Ubicación de Manufacturas Poly en Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT.address)}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-64 w-full border-0 sm:h-[340px] lg:h-[420px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const PRODUCT_OPTIONS = [...MATERIALS.map((m) => `Productos en ${m.label.toLowerCase()}`), "Otro"];

const EMPTY_FORM: ContactData = {
  nombre: "",
  correo: "",
  telefono: "",
  empresa: "",
  ruc: "",
  producto: PRODUCT_OPTIONS[0],
  mensaje: "",
};

function ContactForm() {
  const [f, setF] = useState(EMPTY_FORM);
  const [ok, setOk] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  /** Campo trampa: los bots lo completan, las personas no lo ven. */
  const [honeypot, setHoneypot] = useState("");
  const [captcha, setCaptcha] = useState("");
  /** Momento en que el formulario quedó visible, para la trampa de tiempo. */
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = (k: keyof ContactData) => (e: { target: { value: string } }) => {
    setError("");
    setF((s) => ({ ...s, [k]: e.target.value }));
  };

  const valid = validate(f) === null && (!turnstileEnabled || Boolean(captcha));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    try {
      const res = await sendContact(f, { honeypot, startedAt: startedAt.current, captcha });
      if (res.mode === "whatsapp") window.open(res.url, "_blank", "noopener,noreferrer");
      setOk(true);
    } catch (err) {
      setError(
        err instanceof ContactError ? err.message : "No pudimos enviar el mensaje. Probá por WhatsApp.",
      );
    } finally {
      setSending(false);
    }
  };

  if (ok) {
    return (
      <div className="grid h-full place-items-center rounded-3xl border border-white/10 bg-carbon p-10 text-center">
        <div>
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-wa text-white">
            <Check size={30} />
          </span>
          <h3 className="mt-5 font-display text-[23px] font-bold text-white">
            ¡Listo, {f.nombre.trim().split(" ")[0]}!
          </h3>
          <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-steel-2">
            {contactEnabled
              ? "Recibimos tu solicitud. Te contactamos a la brevedad con muestras y cotización."
              : "Te abrimos WhatsApp con tu mensaje ya escrito. Presiona enviar y te respondemos en el día."}
          </p>
          <button
            onClick={() => {
              setOk(false);
              setF(EMPTY_FORM);
              setCaptcha("");
              startedAt.current = Date.now();
            }}
            className="mt-6 rounded-full border border-white/15 px-6 py-2.5 font-display font-semibold text-white transition-colors hover:bg-white/10"
          >
            Enviar otro
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="rounded-3xl border border-white/10 bg-carbon p-6 md:p-8" onSubmit={submit} noValidate>
      <h3 className="font-display text-[22px] font-bold tracking-tight text-white">
        Pide tu cotización
      </h3>
      <p className="mt-1.5 text-[14.5px] text-steel-2">
        {contactEnabled
          ? "Te respondemos con muestras, plazos y precio por millar."
          : "Completa tus datos y te abrimos WhatsApp con el mensaje listo."}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Nombre completo" req value={f.nombre} onChange={set("nombre")} placeholder="Tu nombre" autoComplete="name" maxLength={LIMITS.nombre} />
        <Field label="Correo" req type="email" value={f.correo} onChange={set("correo")} placeholder="tucorreo@empresa.com" autoComplete="email" maxLength={LIMITS.correo} />
        <Field label="Teléfono" req value={f.telefono} onChange={set("telefono")} placeholder="+51 9…" autoComplete="tel" maxLength={LIMITS.telefono} />
        <Field label="Empresa" value={f.empresa} onChange={set("empresa")} placeholder="Nombre de tu empresa" autoComplete="organization" maxLength={LIMITS.empresa} />
        <Field label="RUC" value={f.ruc} onChange={set("ruc")} placeholder="N° de RUC" inputMode="numeric" maxLength={LIMITS.ruc} />
        <Field label="Qué estás buscando" as="select" value={f.producto} onChange={set("producto")}>
          {PRODUCT_OPTIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </Field>
      </div>

      <Field
        className="mt-4"
        label="Mensaje"
        as="textarea"
        rows={3}
        value={f.mensaje}
        onChange={set("mensaje")}
        placeholder="Cantidad aproximada, material, si ya tienes el logo…"
        maxLength={LIMITS.mensaje}
      />

      {/* Campo trampa: invisible para personas, irresistible para bots. */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden opacity-0">
        <label>
          No completar este campo
          <input
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      <Turnstile onToken={setCaptcha} />

      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-danger/10 px-4 py-3 text-[13.5px] font-medium text-danger">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Btn variant="accent" type="submit" disabled={!valid || sending}>
          {sending ? (
            <>
              <Loader2 size={17} className="animate-spin" /> Enviando…
            </>
          ) : (
            <>
              {contactEnabled ? "Enviar solicitud" : "Continuar por WhatsApp"}
              {contactEnabled ? <Send size={17} /> : <IconWA size={17} />}
            </>
          )}
        </Btn>
        <p className="text-[12.5px] text-steel-2">Sin compromiso. No compartimos tus datos.</p>
      </div>
    </form>
  );
}

/* =============================== FOOTER =============================== */

function Footer({ goto }: { goto: (id: string) => void }) {
  return (
    <footer className="relative isolate overflow-hidden bg-ink text-white">
      <div className="grain absolute inset-0 -z-10" aria-hidden="true" />
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:gap-10 sm:py-14 md:grid-cols-4">
        <div className="col-span-2">
          <p className="max-w-sm text-[14.5px] leading-relaxed text-steel-2">
            Diseñamos y fabricamos los detalles que le dan identidad a marcas de la industria
            textil, promocional y del calzado. Fabricación propia en Lima, Perú.
          </p>
          <div className="mt-6 flex gap-2">
            {["FB", "IG", "IN"].map((t) => (
              <span
                key={t}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 font-mono text-[11px] text-steel-2 transition-colors duration-300 hover:border-accent-hi/40 hover:bg-accent-hi/15 hover:text-accent-hi"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="label-mono text-accent-hi">Navegar</p>
          <div className="mt-4 flex flex-col items-start gap-2.5">
            {NAV.map(([label, id]) => (
              <button
                key={id}
                onClick={() => goto(id)}
                className="text-[14.5px] text-steel-2 transition-colors hover:text-white"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="label-mono text-accent-hi">Soluciones</p>
          <div className="mt-4 flex flex-col items-start gap-2.5">
            {SOLUTIONS.map((s) => (
              <a
                key={s.title}
                {...linkTo(solutionPath(s))}
                className="text-[14.5px] text-steel-2 transition-colors hover:text-white"
              >
                {s.title}
              </a>
            ))}
          </div>
          <p className="label-mono mt-8 text-accent-hi">Contacto</p>
          <a
            href={CONTACT.phoneHref}
            className="mt-4 block text-[14.5px] text-steel-2 transition-colors hover:text-white"
          >
            {CONTACT.phone}
          </a>
          <a
            href={CONTACT.mobileHref}
            className="mt-2 block text-[14.5px] text-steel-2 transition-colors hover:text-white"
          >
            {CONTACT.mobile}
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="mt-2 block text-[14.5px] text-steel-2 transition-colors hover:text-white"
          >
            {CONTACT.email}
          </a>
        </div>
      </div>

      {/* Cierre: el logo en grande, de lado a lado con el lema. */}
      <div className="shell flex flex-col gap-8 border-t border-white/8 py-12 lg:flex-row lg:items-end lg:justify-between lg:py-16">
        <Logo stamp className="h-auto w-[78%] max-w-[560px] sm:w-[52%] lg:w-[34vw] lg:max-w-none" />
        <p className="font-display text-[clamp(2rem,4.6vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-white lg:text-right">
          Creamos los <span className="text-accent-hi">detalles</span>
          <br />
          que definen tu marca.
        </p>
      </div>

      <div className="shell flex flex-wrap items-center justify-between gap-3 border-t border-white/8 py-5">
        <p className="text-[12.5px] text-steel-2/70">
          © {new Date().getFullYear()} Manufacturas Poly S.A.C.
        </p>
        <p className="text-[12.5px] text-steel-2/70">San Juan de Lurigancho, Lima</p>
      </div>
    </footer>
  );
}

/* ============================ MODAL DE PIEZA =========================== */

function PieceModal({ piece, onClose }: { piece: Piece; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div
      className="anim-fade fixed inset-0 z-50 flex justify-center overflow-y-auto bg-ink/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={piece.name}
    >
      <div
        className="anim-pop m-auto w-full max-w-3xl overflow-hidden rounded-[28px] bg-carbon shadow-deep"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid md:grid-cols-2">
          <div className="group relative">
            <PieceVisual piece={piece} full className="h-64 w-full md:h-full md:min-h-[420px]" padding="14%" />
            <button
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ink/70 text-white backdrop-blur transition-colors hover:bg-ink/90 md:hidden"
            >
              <X size={18} />
            </button>
          </div>

          <div className="p-6 md:p-8">
            <div className="flex items-start justify-end">
              <button
                onClick={onClose}
                aria-label="Cerrar"
                className="hidden rounded-lg p-1.5 text-steel-2 transition-colors hover:bg-white/10 hover:text-white md:block"
              >
                <X size={20} />
              </button>
            </div>

            <h3 className="font-display text-[27px] font-bold leading-tight tracking-tight text-white">
              {piece.name}
            </h3>

            {piece.desc && (
              <p className="mt-4 text-[15px] leading-relaxed text-steel-2">{piece.desc}</p>
            )}

            <Btn variant="wa" href={waHref(piece)} className="mt-6 w-full">
              <IconWA size={19} /> Consultar por WhatsApp
            </Btn>
            <p className="mt-2.5 text-center text-[12px] text-steel-2">
              Sin precios en línea: cada pedido se cotiza según diseño y volumen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
