/* Apertura: titolo con due frasi evidenziate a mano (Kokonut MarkerText) e la demo di David,
   in cui un messaggio su Telegram diventa una riga in Notion. Animata con Motion. */
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Mark, MarkerText } from "@/components/kokonutui/marker-text";
import { useLang } from "@/lib/lang";

const EASE = [0.2, 0.7, 0.1, 1] as const;

// I comandi sono quelli reali di David (docs/features.md); risposte e righe sono ricostruite.
const SCENES = [
  {
    db: "Expenses",
    seed: [["Groceries", "Food", "34,10 €"], ["Train ticket", "Other", "8,00 €"]],
    say: "Add e Coffee 2,50",
    reply: "✓ Coffee · 2,50 € · Food",
    row: ["Coffee", "Food", "2,50 €"],
  },
  {
    db: "Calendar",
    seed: [["Team call", "Mon", "09:30"], ["Gym", "Wed", "18:00"]],
    say: "Remind Dentist tr - 10",
    reply: "✓ Dentist · tomorrow · 10:00",
    row: ["Dentist", "Tomorrow", "10:00"],
  },
  {
    db: "Learn",
    seed: [["Deep Work", "Book", "Done"], ["Sleep and memory", "Article", "Done"]],
    say: "Learn video youtu.be/…",
    reply: "✓ Summary saved in Learn",
    row: ["Video summary", "Video", "New"],
  },
];

type Phase = "typing" | "sent" | "row" | "reply";

function useDemo(running: boolean) {
  const reduce = useReducedMotion();
  const [scene, setScene] = useState(0);
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState<Phase>(reduce ? "reply" : "typing");

  useEffect(() => {
    if (!running || reduce) return;
    const s = SCENES[scene];
    let timer: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (typed < s.say.length) timer = setTimeout(() => setTyped((n) => n + 1), 45 + Math.random() * 50);
      else timer = setTimeout(() => setPhase("sent"), 350);
    } else if (phase === "sent") timer = setTimeout(() => setPhase("row"), 800);
    else if (phase === "row") timer = setTimeout(() => setPhase("reply"), 450);
    else
      timer = setTimeout(() => {
        if (document.hidden) return; // riparte quando la scheda torna visibile
        setScene((i) => (i + 1) % SCENES.length);
        setTyped(0);
        setPhase("typing");
      }, 3200);
    return () => clearTimeout(timer);
  }, [running, reduce, scene, typed, phase]);

  useEffect(() => {
    const wake = () => {
      if (!document.hidden && phase === "reply") {
        setScene((i) => (i + 1) % SCENES.length);
        setTyped(0);
        setPhase("typing");
      }
    };
    document.addEventListener("visibilitychange", wake);
    return () => document.removeEventListener("visibilitychange", wake);
  }, [phase]);

  return { s: SCENES[scene], scene, typed, phase };
}

function DavidDemo({ running }: { running: boolean }) {
  const { s, scene, typed, phase } = useDemo(running);
  const sent = phase !== "typing";
  const rowIn = phase === "row" || phase === "reply";
  const box = "flex min-w-0 flex-col rounded-[10px] border border-on-dark/15 bg-on-dark/[.035]";
  const bar = "flex items-center gap-3 border-b border-on-dark/10 px-4 py-3 tracking-wide";
  const tag = "ml-auto text-[.85em] uppercase tracking-[.14em] opacity-45";

  return (
    <div aria-hidden className="grid grid-cols-1 gap-3 font-mono text-[clamp(.66rem,.35vw+.55rem,.8rem)] sm:grid-cols-[minmax(0,1fr)_2.2rem_minmax(0,1fr)] sm:gap-0">
      <div className={`${box} min-h-[12rem] sm:min-h-[19rem]`}>
        <div className={bar}>
          <span className="size-[.55rem] rounded-full border border-current" />
          David <span className={tag}>Telegram</span>
        </div>
        <div className="flex flex-1 flex-col justify-end gap-2 overflow-hidden p-4">
          <AnimatePresence mode="popLayout">
            {sent && (
              <motion.div
                key={`me-${scene}`}
                layout
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.3 } }}
                transition={{ duration: 0.4, ease: EASE }}
                className="max-w-[92%] self-end rounded-[9px] rounded-br-[2px] bg-leaf px-3 py-2 text-white"
              >
                {s.say}
              </motion.div>
            )}
            {phase === "reply" && (
              <motion.div
                key={`bot-${scene}`}
                layout
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.3 } }}
                transition={{ duration: 0.4, ease: EASE }}
                className="max-w-[92%] self-start rounded-[9px] rounded-bl-[2px] bg-on-dark/10 px-3 py-2"
              >
                {s.reply}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="mx-4 mb-4 min-h-[2.5em] overflow-hidden rounded-[9px] border border-on-dark/15 px-3 py-2 whitespace-nowrap">
          {sent ? "" : s.say.slice(0, typed)}
          <span className="ml-px inline-block h-[1em] w-px animate-[blink_1s_steps(1)_infinite] bg-current align-[-.15em]" />
        </div>
      </div>

      <div className="hidden items-center sm:flex">
        <motion.span
          className="block h-px w-full origin-left bg-leaf"
          animate={{ scaleX: rowIn ? 1 : 0, opacity: rowIn ? 1 : 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
        />
      </div>

      <div className={`${box} min-h-[9rem] sm:min-h-[19rem]`}>
        <div className={bar}>
          <span className="size-[.6rem] rounded-[2px] bg-leaf" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={s.db} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
              {s.db}
            </motion.span>
          </AnimatePresence>
          <span className={tag}>Notion</span>
        </div>
        <div className="flex flex-col py-1">
          {s.seed.map((r) => (
            <Row key={`${scene}-${r[0]}`} cells={r} />
          ))}
          <AnimatePresence>{rowIn && <Row key={`new-${scene}`} cells={s.row} fresh />}</AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Row({ cells, fresh }: { cells: string[]; fresh?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={`grid grid-cols-[1.2fr_1fr_auto] gap-3 border-b border-on-dark/[.08] px-4 py-2.5 ${fresh ? "bg-leaf/25" : ""}`}
    >
      {cells.map((c, i) => (
        <span key={i} className={`truncate ${i === 1 ? "opacity-55" : ""} ${i === 2 ? "text-mint" : ""}`}>
          {c}
        </span>
      ))}
    </motion.div>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const { t } = useLang();
  const [a, m1, b, m2, c] = t.hero.title;
  const up = (d: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease: EASE, delay: d },
  });

  return (
    <section
      id="top"
      data-dark
      className="dark gut relative grid min-h-[78svh] items-end gap-10 overflow-hidden bg-forest pt-24 pb-14 text-on-dark md:min-h-svh md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-[clamp(2rem,5vw,5rem)] md:pb-[clamp(3.2rem,6vw,4.5rem)]"
    >
      <div className="order-2 md:order-1">
        <motion.p className="eyebrow" {...up(0)}>
          {t.hero.label}
        </motion.p>
        <motion.div {...up(0.12)}>
          <MarkerText as="h1" show={ready} gap={250} className="my-5 max-w-[22em] text-[clamp(1.35rem,2.1vw+.6rem,2.25rem)] leading-[1.28] font-light text-pretty italic">
            {a}
            <Mark type="underline" color="#8fd0a8" strokeWidth={2.4}>
              {m1}
            </Mark>
            {b}
            <Mark type="highlight" color="rgba(68,131,97,.55)">
              {m2}
            </Mark>
            {c}
          </MarkerText>
        </motion.div>
        <motion.a href="#sistemi" className="link-u" {...up(0.24)}>
          {t.hero.cta} →
        </motion.a>
      </div>

      <motion.div
        className="order-1 self-center md:order-2"
        initial={{ opacity: 0, y: 24 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
      >
        <DavidDemo running={ready} />
        <p className="mt-4 text-right font-sans text-[.6rem] tracking-[.18em] text-on-dark/60 uppercase">{t.hero.note}</p>
      </motion.div>
    </section>
  );
}
