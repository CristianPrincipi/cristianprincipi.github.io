import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { useLang } from "@/lib/lang";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.7, 0.1, 1] as const;
const EASE_IO = [0.76, 0, 0.24, 1] as const;

/** L'unica rivelazione della pagina: le immagini dei sistemi si scoprono dall'alto, una volta.
    Il ritaglio sta sul figlio, così l'osservatore vede sempre il contenitore intero. */
export function Unveil({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        variants={{ hide: { clipPath: "inset(0 0 100% 0)", y: 28 }, show: { clipPath: "inset(0 0 0% 0)", y: 0 } }}
        transition={{ clipPath: { duration: 1.2, ease: EASE_IO }, y: { duration: 1.4, ease: EASE } }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function SecHead({ left, right, dark, index }: { left: string; right?: string; dark?: boolean; index?: boolean }) {
  return (
    <header className={cn("mb-[clamp(2.5rem,6vw,5rem)] flex justify-between gap-8 border-t pt-5", dark ? "border-on-dark/15" : "border-border")}>
      <p className="eyebrow" data-index={index ? "" : undefined}>
        {left}
      </p>
      {right && <p className="eyebrow hidden text-right sm:block">{right}</p>}
    </header>
  );
}

export function Mission() {
  const { t } = useLang();
  return (
    <section id="missione" className="gut mx-auto grid max-w-[1500px] gap-[clamp(2rem,8vw,9rem)] pt-[clamp(5rem,12vw,10rem)] pb-[clamp(3rem,7vw,6rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div>
        <p className="eyebrow" data-index="">
          {t.mission.label}
        </p>
        <p className="mt-5 text-[clamp(2rem,4.3vw,3.9rem)] leading-[1.02] font-light tracking-[-.015em]">{t.mission.big}</p>
        <figure className="mt-[clamp(1.8rem,3.5vw,3rem)]">
          <video
            controls
            playsInline
            preload="none"
            poster="assets/img/mission-film.webp?v=4"
            width={1280}
            height={720}
            aria-label="What could run by itself? Animated film, 29 seconds, in English"
            className="block aspect-video h-auto w-full rounded-[4px] border border-border bg-[#fbf8f0]"
          >
            <source src="assets/video/mission-film-senza-macchie.mp4?v=2" type="video/mp4" />
          </video>
          <figcaption className="mt-2 italic text-muted-foreground">{t.mission.film}</figcaption>
        </figure>
      </div>
      <div className="md:pt-24">
        <p className="text-[clamp(1.05rem,.6vw+.9rem,1.3rem)] text-pretty">{t.mission.p1}</p>
        <ul className="mt-10 border-t border-border">
          {t.mission.principles.map(([title, desc]) => (
            <li key={title} className="grid gap-1 border-b border-border py-4 text-[.95rem] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] sm:gap-6">
              <b className="font-medium">{title}</b>
              <span className="text-muted-foreground">{desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Il nome gigante che sale lettera per lettera. */
export function Wordmark() {
  const reduce = useReducedMotion();
  const letters = "Cristian Principi".split("");
  return (
    <div aria-hidden className="gut overflow-hidden border-b border-border">
      <motion.div
        initial="hide"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="pt-[.12em] -mb-[.07em] text-right text-[clamp(2rem,9.3vw,11rem)] leading-[.86] font-light tracking-[-.02em] whitespace-nowrap uppercase"
      >
        {letters.map((c, i) =>
          c === " " ? (
            " "
          ) : (
            <motion.span
              key={i}
              className="inline-block"
              variants={reduce ? {} : { hide: { y: "105%" }, show: { y: 0 } }}
              transition={{ duration: 1.1, ease: EASE, delay: i * 0.028 }}
            >
              {c}
            </motion.span>
          )
        )}
      </motion.div>
    </div>
  );
}
