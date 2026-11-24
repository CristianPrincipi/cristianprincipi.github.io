/* Sistemi 01, 03, 04, 05. Il 02 (The Office) è una fascia scura a parte, in Office.tsx. */
import { motion, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/lang";
import { cn } from "@/lib/utils";
import { SecHead, Unveil } from "./Mission";
import { Office } from "./Office";

const EASE = [0.2, 0.7, 0.1, 1] as const;

function Body({ num, kind, title, desc, facts, children }: { num: string; kind: string; title: ReactNode; desc: string; facts?: string[]; children?: ReactNode }) {
  return (
    <div className="min-w-0 pb-1">
      <p className="eyebrow">
        <span className="num mr-2">{num}</span>
        {kind}
      </p>
      <h2 className="mt-3 mb-4 text-[clamp(1.7rem,2.4vw+.6rem,2.7rem)] leading-[1.08] font-normal tracking-[-.01em]">{title}</h2>
      <p className="text-[.98rem] text-pretty text-ink/85">{desc}</p>
      {facts && (
        <ul className="mt-5 mb-6 border-t border-border text-[.86rem]">
          {facts.map((f) => (
            <li key={f} className="border-b border-border py-2.5 text-muted-foreground">
              {f}
            </li>
          ))}
        </ul>
      )}
      {children}
    </div>
  );
}

const ext = { target: "_blank", rel: "noopener" } as const;

function David() {
  const { t } = useLang();
  const cmds: [string, string][] = [
    ["Add e", "Coffee 2,50"],
    ["B", ""],
    ["Remind", "Dentist tr - 10"],
    ["Learn video", "youtu.be/…"],
    ["Implement", "… - Brain"],
    ["Get", "? - Finance"],
    ["undo", ""],
  ];
  return (
    <article className="grid items-end gap-8 md:grid-cols-12 md:gap-x-[clamp(1rem,2.4vw,2.4rem)]">
      <Unveil className="md:col-span-7">
        <div className="flex min-h-[clamp(17rem,30vw,27rem)] flex-col justify-center rounded-[3px] bg-forest p-[clamp(1.4rem,3.4vw,3.2rem)] font-mono text-[clamp(.72rem,.4vw+.6rem,.92rem)] text-on-dark">
          <p className="mb-5 text-[.82em] tracking-[.16em] uppercase opacity-50">david · telegram</p>
          {cmds.map(([c, arg], i) => (
            <p key={c} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-on-dark/10 py-2">
              <b className="font-medium text-mint">{c}</b>
              {arg}
              <i className="ml-auto text-right font-serif text-[1.08em] opacity-55 max-sm:ml-0 max-sm:basis-full max-sm:text-left">{t.david.cmds[i]}</i>
            </p>
          ))}
        </div>
      </Unveil>
      <div className="md:col-span-4 md:col-start-9">
        <Body num="01" kind={t.david.kind} title="David" desc={t.david.desc} facts={t.david.facts}>
          <a className="link-u" href="https://github.com/CristianPrincipi/Notion-Telegram-Bot" {...ext}>
            {t.sys.code} →
          </a>
        </Body>
      </div>
    </article>
  );
}

/* ---------- Telefoni sfogliabili ---------- */

type Screen = { k: string; label: string; src?: string; video?: string; nonav?: boolean };
type Hot = { go: string; l: number; t: number; w: number; h: number };

function Phone({ name, ratio, screens, hots }: { name: string; ratio: string; screens: Screen[]; hots: Hot[] }) {
  const reduce = useReducedMotion();
  const [cur, setCur] = useState(screens[0].k);
  const videoRef = useRef<HTMLVideoElement>(null);
  const active = screens.find((s) => s.k === cur)!;

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (active.video && !reduce) v.play().catch(() => {});
    else v.pause();
  }, [active, reduce]);

  return (
    <figure className="min-w-0">
      <div
        className="relative overflow-hidden rounded-[clamp(14px,2vw,26px)] bg-forest shadow-[0_0_0_1px_rgba(22,32,26,.16),0_30px_60px_-30px_rgba(20,35,27,.45)]"
        style={{ aspectRatio: ratio }}
      >
        {screens.map((s) =>
          s.video ? (
            <motion.video
              key={s.k}
              ref={videoRef}
              src={s.video}
              poster={s.src}
              muted
              loop
              playsInline
              preload="none"
              aria-label={`${name}: ${s.label}`}
              className="absolute inset-0 size-full object-cover object-top"
              initial={false}
              animate={{ opacity: s.k === cur ? 1 : 0, scale: s.k === cur ? 1 : 1.03 }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          ) : (
            <motion.img
              key={s.k}
              src={s.src}
              srcSet={`${s.src!.replace(".webp", "-400.webp")} 400w, ${s.src} 720w`}
              sizes="(max-width:900px) min(46vw,230px), min(22vw,330px)"
              alt={`${name}: ${s.label}`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover object-top"
              initial={false}
              animate={{ opacity: s.k === cur ? 1 : 0, scale: s.k === cur ? 1 : 1.03 }}
              transition={{ duration: 0.5, ease: EASE }}
              aria-hidden={s.k !== cur}
            />
          )
        )}
        {!active.nonav &&
          hots.map((h) => (
            <button
              key={h.go + h.l}
              type="button"
              aria-label={screens.find((s) => s.k === h.go)?.label}
              onClick={() => setCur(h.go)}
              className="absolute cursor-pointer rounded-[10px] transition-colors duration-150 hover:bg-leaf/20 hover:shadow-[inset_0_0_0_2px_#448361] focus-visible:bg-leaf/20"
              style={{ left: `${h.l}%`, top: `${h.t}%`, width: `${h.w}%`, height: `${h.h}%` }}
            />
          ))}
      </div>
      <figcaption className="mt-3 text-[.85rem]">
        <b className="mb-1 block font-medium">{name}</b>
        <span className="flex flex-wrap gap-x-3.5 gap-y-1">
          {screens.map((s) => (
            <button
              key={s.k}
              type="button"
              aria-pressed={s.k === cur}
              onClick={() => setCur(s.k)}
              className={cn(
                "cursor-pointer py-0.5 italic transition-colors duration-150",
                s.k === cur ? "text-leaf shadow-[0_1px_0_currentColor]" : "text-muted-foreground hover:text-ink"
              )}
            >
              {s.label}
            </button>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}

function Apps() {
  const { t } = useLang();
  const st = t.apps.steady;
  const sn = t.apps.stillnote;
  const img = (n: string) => `assets/img/${n}.webp`;
  const steady: Screen[] = [
    { k: "week", label: st.week, src: img("steady-week") },
    { k: "month", label: st.month, src: img("steady-month") },
    { k: "year", label: st.year, src: img("steady-year") },
    { k: "stats", label: st.stats, src: img("steady-stats") },
    { k: "settings", label: st.settings, src: img("steady-settings") },
    { k: "habits", label: st.habits, src: img("steady-habits"), nonav: true },
    { k: "widgets", label: st.widgets, src: img("steady-widgets"), video: "assets/video/steady-widgets.mp4", nonav: true },
  ];
  const steadyHots: Hot[] = ["month", "week", "year", "stats", "settings"].map((go, i) => ({ go, l: i * 20, t: 88, w: 20, h: 12 }));
  const stillnote: Screen[] = [
    { k: "today", label: sn.today, src: img("stillnote-today") },
    { k: "calendar", label: sn.calendar, src: img("stillnote-calendar") },
    { k: "projects", label: sn.projects, src: img("stillnote-projects") },
    { k: "new-task", label: sn.newTask, src: img("stillnote-new-task"), nonav: true },
    { k: "night", label: sn.night, src: img("stillnote-night"), nonav: true },
    { k: "widgets", label: sn.widgets, src: img("stillnote-widgets"), nonav: true },
  ];
  const stillHots: Hot[] = [
    { go: "calendar", l: 0, t: 90, w: 33.3, h: 10 },
    { go: "today", l: 33.3, t: 90, w: 33.4, h: 10 },
    { go: "projects", l: 66.7, t: 90, w: 33.3, h: 10 },
    { go: "new-task", l: 74, t: 79, w: 22, h: 10 },
  ];

  return (
    <article className="grid items-end gap-8 md:grid-cols-12 md:gap-x-[clamp(1rem,2.4vw,2.4rem)]">
      <div className="grid w-full max-w-[30rem] grid-cols-2 items-start gap-[clamp(1rem,2.4vw,2.4rem)] md:col-span-6 md:col-start-2 md:max-w-none">
        <Phone name="Steady" ratio="720/1584" screens={steady} hots={steadyHots} />
        <div className="mt-[22%]">
          <Phone name="StillNote" ratio="780/1688" screens={stillnote} hots={stillHots} />
        </div>
      </div>
      <div className="md:col-span-4 md:col-start-9">
        <Body num="03" kind={t.apps.kind} title={<>Steady <em className="font-light text-muted-foreground">&amp;</em> StillNote</>} desc={t.apps.desc} facts={t.apps.facts}>
          <p className="flex flex-wrap gap-x-8 gap-y-3">
            <a className="link-u" href="https://github.com/CristianPrincipi/Steady-Habit-Tracker" {...ext}>
              Steady →
            </a>
            <a className="link-u" href="https://github.com/CristianPrincipi/StillNote" {...ext}>
              StillNote →
            </a>
          </p>
        </Body>
      </div>
    </article>
  );
}

function NotionShot() {
  const { t } = useLang();
  return (
    <article className="grid items-end gap-8 md:grid-cols-12 md:gap-x-[clamp(1rem,2.4vw,2.4rem)]">
      <div className="md:order-2 md:col-span-7 md:col-start-6">
        <Unveil>
          <figure className="overflow-hidden rounded-[10px] bg-[#191919] shadow-[0_0_0_1px_rgba(22,32,26,.16),0_30px_60px_-34px_rgba(20,35,27,.5)]">
            <img
              src="assets/img/notion-life-os.webp"
              srcSet="assets/img/notion-life-os-800.webp 800w, assets/img/notion-life-os.webp 1410w"
              sizes="(max-width:900px) 92vw, 52vw"
              width={1410}
              height={1425}
              loading="lazy"
              decoding="async"
              alt={t.notion.alt}
              className="w-full"
            />
          </figure>
        </Unveil>
      </div>
      <div className="md:order-1 md:col-span-4 md:col-start-1 md:row-start-1">
        <Body num="04" kind={t.notion.kind} title={t.notion.title} desc={t.notion.desc} facts={t.notion.facts} />
      </div>
    </article>
  );
}

const DB_ICONS: [string, string, ReactNode][] = [
  ["Expenses", "Add e · B", <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6" /></>],
  ["Months", "Month", <><rect x="4" y="5" width="16" height="15" rx="1.5" /><path d="M4 10h16M8 3v4M16 3v4" /></>],
  ["Books", "Add b · Add q", <><path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h10" /></>],
  ["Areas", "", <path d="M12 3l8.5 6.2-3.2 10.3H6.7L3.5 9.2z" />],
  ["Learn", "Learn", <><path d="M2.5 9L12 4.5 21.5 9 12 13.5z" /><path d="M6.5 11.2V16c1.6 1.6 3.4 2.4 5.5 2.4s3.9-.8 5.5-2.4v-4.8" /></>],
  ["Brain", "Implement · Get", <><circle cx="12" cy="5" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="19" cy="18" r="2" /><circle cx="12" cy="13" r="2" /><path d="M12 7v4M10.4 14.3L6.4 16.6M13.6 14.3l4 2.3" /></>],
  ["Finance", "Implement · Get", <><path d="M3 9.5L12 4l9 5.5z" /><path d="M6 10v7M10 10v7M14 10v7M18 10v7M3.5 20h17" /></>],
  ["Diet", "Implement · Get", <><path d="M19.5 4.5C10 4 5 8.5 5 14.5c0 1.5.4 2.8 1 4 6.5.5 13.5-3 13.5-14z" /><path d="M4 20.5C7 15 10.5 12 15 9.5" /></>],
];

function Template() {
  const { t } = useLang();
  return (
    <article className="grid items-end gap-8 md:grid-cols-12 md:gap-x-[clamp(1rem,2.4vw,2.4rem)]">
      <Unveil className="md:col-span-7">
        <div className="bg-paper-2 p-[clamp(1.4rem,3.4vw,3.2rem)] font-mono text-[clamp(.72rem,.4vw+.6rem,.92rem)]">
          <p className="mb-5 text-[.82em] tracking-[.16em] uppercase opacity-60">{t.template.head}</p>
          <ul className="border-t border-border">
            {DB_ICONS.map(([name, cmd, icon], i) => (
              <li
                key={name}
                className="grid grid-cols-[1.5em_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-0.5 border-b border-border px-1.5 py-3 transition-[background-color,translate] duration-200 hover:translate-x-2 hover:bg-paper sm:grid-cols-[1.5em_6.5em_minmax(0,1fr)_auto]"
              >
                <svg viewBox="0 0 24 24" aria-hidden className="size-[1.45em] fill-none stroke-leaf stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]">
                  {icon}
                </svg>
                <b className="font-medium">{name}</b>
                <span className="font-serif text-[1.1em] text-muted-foreground italic max-sm:col-span-2 max-sm:col-start-2 max-sm:row-start-2">{t.template.rows[i]}</span>
                <code className="text-[.86em] whitespace-nowrap text-leaf">{cmd}</code>
              </li>
            ))}
          </ul>
        </div>
      </Unveil>
      <div className="md:col-span-4 md:col-start-9">
        <Body num="05" kind={t.template.kind} title={t.template.title} desc={t.template.desc}>
          <a className="link-u" href="https://protective-cost-810.notion.site/David-Notion-Template-3e853cc47bc281a28e30c6f0d37acbcf" {...ext}>
            {t.template.link} →
          </a>
        </Body>
      </div>
    </article>
  );
}

export function Systems() {
  const { t } = useLang();
  const gap = "mb-[clamp(5rem,12vw,10rem)]";
  return (
    <section id="sistemi" className="pt-[clamp(2rem,4vw,3rem)]">
      <div className="gut mx-auto max-w-[1500px]">
        <h2 className="sr-only">{t.nav.systems}</h2>
        <SecHead index left={t.sys.label} right={t.sys.sub} />
        <div className={gap}>
          <David />
        </div>
      </div>

      <Office />

      <div className="gut mx-auto max-w-[1500px] pt-[clamp(5rem,12vw,10rem)] pb-[clamp(3rem,8vw,7rem)]">
        <div className={gap}>
          <Apps />
        </div>
        <div className={gap}>
          <NotionShot />
        </div>
        <Template />
      </div>
    </section>
  );
}

