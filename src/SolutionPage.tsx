import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { WA } from "./data";
import { SOLUTIONS, solutionPath } from "./solutions";
import type { Solution } from "./solutions";
import type { SolutionImages } from "./lib/sanity";
import { linkTo } from "./lib/router";
import { Btn, Eyebrow, Reveal } from "./ui";
import { IconWA } from "./visuals";

/* ------------------------------------------------------------------ *
 *  Página de una Solución: /soluciones/<slug>
 *
 *  Cabecera con foto de portada, 4 beneficios, galería editorial
 *  (mosaico con pies de foto, no el carrete de Productos), proceso en
 *  4 pasos, llamado a la acción y enlaces a las otras dos soluciones.
 * ------------------------------------------------------------------ */

const waHref = (title: string) =>
  `https://wa.me/${WA}?text=` +
  encodeURIComponent(`Hola Manufacturas Poly, me interesa: ${title}. ¿Me cuentan más?`);

export function SolutionPage({
  solution: s,
  images,
  goto,
}: {
  solution: Solution;
  images?: SolutionImages;
  goto: (id: string) => void;
}) {
  const n = SOLUTIONS.indexOf(s) + 1;
  const own = images?.gallery.length ? images.gallery : null;
  const gallery = own ?? s.images;
  const cover = images?.cover ?? gallery[0];
  const second = gallery[1] ?? gallery[0];
  const others = SOLUTIONS.filter((o) => o.key !== s.key);

  return (
    <>
      {/* ------------------------------ cabecera ------------------------------ */}
      <section className="relative isolate overflow-hidden bg-ink pb-16 pt-[120px] text-white sm:pt-[150px] lg:pb-24 lg:pt-[170px]">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_75%_10%,#152230_0%,#0a0f17_55%,#06090f_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(45%_55%_at_78%_45%,rgba(79,179,255,.14),transparent_70%)]" />
          <div className="grain absolute inset-0 opacity-50" />
        </div>

        <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <Reveal>
              <button
                onClick={() => goto("soluciones")}
                className="mb-8 inline-flex items-center gap-2 font-display text-[14px] font-semibold text-steel-2 transition-colors hover:text-white"
              >
                <ArrowLeft size={16} /> Todas las soluciones
              </button>
            </Reveal>
            <Reveal delay={60}>
              <Eyebrow light>
                {String(n).padStart(2, "0")} · {s.tag}
              </Eyebrow>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="font-display text-[clamp(2.3rem,1rem+4.2vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.045em]">
                {s.title}
              </h1>
            </Reveal>
            <Reveal delay={190}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/70">{s.lead}</p>
            </Reveal>
            <Reveal delay={260}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Btn variant="wa" href={waHref(s.title)}>
                  <IconWA size={18} /> Quiero esto para mi marca
                </Btn>
                <Btn variant="ghost" onClick={() => goto("productos")}>
                  Ver productos <ArrowRight size={18} />
                </Btn>
              </div>
            </Reveal>
          </div>

          {/* Portada con una segunda foto montada encima */}
          <Reveal delay={150}>
            <div className="relative pb-10 pl-0 sm:pl-14">
              <img
                src={cover}
                alt={s.title}
                decoding="async"
                fetchPriority="high"
                className="aspect-[4/3] w-full rounded-[28px] object-cover shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)]"
              />
              <img
                src={second}
                alt=""
                aria-hidden="true"
                decoding="async"
                className="absolute bottom-0 left-0 hidden aspect-square w-[34%] rounded-[22px] border-4 border-ink object-cover shadow-[0_30px_60px_-20px_rgba(0,0,0,.9)] sm:block"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------- beneficios ---------------------------- */}
      <section className="bg-ink py-16 text-white lg:py-24">
        <div className="shell">
          <Reveal>
            <h2 className="h-section max-w-3xl">Qué incluye</h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
            {s.highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 80}>
                <div className="group flex h-full flex-col rounded-3xl border border-white/10 bg-carbon p-4 sm:p-6 transition-all duration-400 hover:-translate-y-1 hover:border-accent-hi/30 hover:bg-carbon-2">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl border border-accent-hi/20 bg-accent-hi/10 text-accent-hi transition-all duration-300 group-hover:bg-accent-hi group-hover:text-ink sm:h-11 sm:w-11">
                    <h.icon size={20} />
                  </span>
                  <h3 className="mt-4 font-display text-[15px] font-semibold leading-snug sm:mt-5 sm:text-[18px]">{h.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-steel-2 sm:mt-2 sm:text-[14.5px]">{h.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------- galería ------------------------------ */}
      <section className="bg-ink pb-16 text-white lg:pb-24">
        <div className="shell">
          <Reveal>
            <h2 className="h-section">En la práctica</h2>
          </Reveal>
          <div className="mt-10 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] lg:auto-rows-[260px] lg:grid-cols-4">
            {gallery.slice(0, 8).map((src, i) => {
              const caption = own ? null : s.captions[i];
              const span = i === 0 ? "col-span-2 row-span-2" : "";
              return (
                <Reveal key={src + i} delay={Math.min(i, 4) * 70} className={span}>
                  <figure className="group relative h-full overflow-hidden rounded-3xl bg-carbon">
                    <img
                      src={src}
                      alt={caption ?? s.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                    />
                    {caption && (
                      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent px-5 pb-4 pt-10 font-display text-[14px] font-semibold text-white">
                        {caption}
                      </figcaption>
                    )}
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ----------------------------- proceso ------------------------------ */}
      <section className="relative isolate overflow-hidden bg-ink py-16 text-white lg:py-24">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_10%_100%,#152436,transparent_65%)]" />
        </div>
        <div className="shell">
          <Reveal>
            <h2 className="h-section">{s.stepsTitle}</h2>
          </Reveal>
          <ol className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:mt-10 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <li key={st.title} className="bg-carbon p-4 sm:p-7">
                <span className="font-display text-[32px] sm:text-[44px] font-bold leading-none tracking-tight text-accent-hi/90">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-[15px] font-semibold leading-snug sm:mt-5 sm:text-[18px]">{st.title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-steel-2 sm:mt-2 sm:text-[14.5px]">{st.text}</p>
              </li>
            ))}
          </ol>

          {/* Llamado a la acción */}
          <Reveal>
            <div className="relative isolate mt-8 overflow-hidden rounded-[28px] border border-white/10 bg-carbon px-6 py-8 sm:mt-10 sm:px-7 sm:py-10 lg:px-12">
              <div className="absolute inset-0 -z-10" aria-hidden="true">
                <div className="absolute inset-0 bg-[radial-gradient(70%_120%_at_90%_10%,rgba(37,211,102,.18),transparent_65%)]" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div>
                  <p className="label-mono text-accent-hi">¿Hablamos?</p>
                  <h3 className="mt-3 font-display text-[28px] font-bold leading-tight tracking-tight lg:text-[34px]">
                    Cuéntanos de tu marca y te asesoramos.
                  </h3>
                </div>
                <Btn variant="wa" href={waHref(s.title)}>
                  <IconWA size={18} /> Escribir por WhatsApp
                </Btn>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------- otras soluciones ------------------------- */}
      <section className="border-t border-white/10 bg-ink py-16 text-white lg:py-20">
        <div className="shell">
          <Reveal>
            <p className="label-mono text-steel-2">Otras soluciones</p>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {others.map((o, i) => (
              <Reveal key={o.key} delay={i * 80}>
                <a
                  {...linkTo(solutionPath(o))}
                  className="group flex h-full items-center gap-5 rounded-3xl border border-white/10 bg-carbon p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-hi/30 hover:bg-carbon-2"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-accent-hi/20 bg-accent-hi/10 text-accent-hi">
                    <o.icon size={22} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="label-mono block text-[10px] text-accent-hi">{o.tag}</span>
                    <span className="mt-1 block font-display text-[19px] font-semibold leading-snug">
                      {o.title}
                    </span>
                  </span>
                  <ArrowUpRight size={20} className="arrow-go shrink-0 text-steel-2 group-hover:text-white" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
