/* Sipario d'apertura e barra di navigazione. */
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/lang";
import { cn } from "@/lib/utils";

const EASE_IO = [0.76, 0, 0.24, 1] as const;
const EASE = [0.2, 0.7, 0.1, 1] as const;

/** Il nome si divide in due e apre la pagina. Una volta per sessione, saltato con movimento ridotto. */
export function Intro({ onOpen }: { onOpen: () => void }) {
  const reduce = useReducedMotion();
  const [show] = useState(() => {
    try {
      if (sessionStorage.getItem("intro") === "1") return false;
      sessionStorage.setItem("intro", "1");
    } catch {
      /* senza sessionStorage il sipario si vede ogni volta: va bene */
    }
    return true;
  });
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const skip = reduce || !show;

  useEffect(() => {
    if (skip) {
      onOpen();
      return;
    }
    let finished: ReturnType<typeof setTimeout> | undefined;
    const go = () => {
      if (finished) return;
      setOpen(true);
      onOpen();
      finished = setTimeout(() => setDone(true), 1400);
    };
    const timer = setTimeout(go, 1700);
    const opts = { once: true, passive: true } as const;
    window.addEventListener("wheel", go, opts);
    window.addEventListener("touchstart", go, opts);
    window.addEventListener("keydown", go, { once: true });
    return () => {
      clearTimeout(timer);
      if (finished) clearTimeout(finished);
      window.removeEventListener("wheel", go);
      window.removeEventListener("touchstart", go);
      window.removeEventListener("keydown", go);
    };
  }, [skip, onOpen]);

  if (skip || done) return null;
  const half = "flex flex-1 items-center bg-paper text-[clamp(1.8rem,4.2vw,3.4rem)] italic overflow-hidden";
  return (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] flex">
          <motion.div
            className={cn(half, "justify-end pr-[.32em]")}
            animate={{ x: open ? "-101%" : 0 }}
            transition={{ duration: 1.2, ease: EASE_IO }}
          >
            <motion.span initial={{ opacity: 0, y: "0.5em" }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}>
              Cristian
            </motion.span>
          </motion.div>
          <motion.div
            className="absolute top-1/2 left-1/2 w-px -translate-x-1/2 -translate-y-1/2 bg-ink"
            initial={{ height: 0 }}
            animate={open ? { height: "100vh", opacity: 0 } : { height: "3.4rem" }}
            transition={open ? { duration: 0.5, ease: EASE_IO } : { duration: 0.7, ease: EASE_IO, delay: 0.9 }}
          />
          <motion.div
            className={cn(half, "justify-start pl-[.32em]")}
            animate={{ x: open ? "101%" : 0 }}
            transition={{ duration: 1.2, ease: EASE_IO }}
          >
            <motion.span initial={{ opacity: 0, y: "0.5em" }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.32 }}>
              Principi
            </motion.span>
          </motion.div>
        </div>
  );
}

/** Barra fissa: chiara sopra la carta, trasparente sopra le parti scure, nascosta scorrendo in giù. */
export function Nav() {
  const { t, lang, setLang } = useLang();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [dark, setDark] = useState(true);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > window.innerHeight * 0.6);
    const probe = 28;
    const onDark = Array.from(document.querySelectorAll<HTMLElement>("[data-dark]")).some((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= probe && r.bottom > probe;
    });
    setDark(onDark);
  });

  const links: [string, string][] = [
    ["#sistemi", t.nav.systems],
    ["#attivita", t.nav.activity],
    ["#storia", t.nav.story],
    ["#contatti", t.nav.contact],
  ];

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      className={cn(
        "gut fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-6 py-4 font-sans text-[.66rem] font-medium uppercase tracking-[.2em] transition-colors duration-300",
        dark ? "text-on-dark" : "bg-paper/85 text-ink backdrop-blur-md"
      )}
    >
      <a href="#top" className="flex items-center gap-3">
        <span className="inline-block size-[.55rem] rounded-full border border-current" />
        Cristian Principi
        <span className="hidden font-serif text-[.8rem] normal-case italic tracking-normal opacity-60 md:inline">{t.nav.role}</span>
      </a>
      <nav aria-label="Sezioni" className="hidden gap-[clamp(1.2rem,4vw,3.5rem)] sm:flex">
        {links.map(([href, label]) => (
          <a key={href} href={href} className="transition-opacity duration-150 hover:opacity-55">
            {label}
          </a>
        ))}
      </nav>
      <div role="group" aria-label="Lingua" className="flex items-center gap-2">
        {(["it", "en"] as const).map((l, i) => (
          <span key={l} className="flex items-center gap-2">
            {i > 0 && <span className="opacity-40">/</span>}
            <button
              type="button"
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              className={cn(
                "cursor-pointer py-1 uppercase transition-opacity duration-150",
                lang === l ? "opacity-100 shadow-[0_1px_0_currentColor]" : "opacity-45 hover:opacity-80"
              )}
            >
              {l}
            </button>
          </span>
        ))}
      </div>
    </motion.header>
  );
}
