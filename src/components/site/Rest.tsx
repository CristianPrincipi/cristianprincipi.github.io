/* Attività (heatmap Bklit con i contributi GitHub veri), Storia, Servizi, Contatti, piede. */
import { motion } from "motion/react";
import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  HeatmapCells,
  HeatmapChart,
  type HeatmapColumn,
  HeatmapInteractionBoundary,
  HeatmapInteractionProvider,
  HeatmapLegend,
  HeatmapTooltip,
  HeatmapXAxis,
} from "@/components/charts/heatmap";
import github from "@/data/github.json";
import { useLang } from "@/lib/lang";
import { SecHead, Unveil } from "./Mission";

/* Chiave pubblica di Web3Forms (form "Portfolio Form"): i messaggi arrivano nella Gmail di Cristian. */
const WEB3FORMS_KEY = "24875e31-7638-4cc0-8817-de07804b386e";

function toDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function Activity() {
  const { t, lang } = useLang();
  const locale = lang === "it" ? "it-IT" : "en-GB";

  const { data, days } = useMemo(() => {
    // le prime due settimane (23 nov - 6 dic 2025) sono vuote e farebbero sovrapporre "nov" e "dic"
    const weeks = (github.weeks as [string, number][][]).filter((w) => w[0][0] >= "2025-12-07");
    const cols: HeatmapColumn[] = weeks.map((w, i) => ({
      bin: i,
      bins: w.map(([date, count]) => {
        const d = toDate(date);
        return { bin: d.getDay(), count, date: d };
      }),
    }));
    return { data: cols, days: weeks.flat().filter(([, c]) => c > 0).length };
  }, []);

  // sui telefoni la griglia scorre: parte dai mesi più recenti, dove c'è l'attività
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  const fetched = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(toDate(github.fetched));
  const dayFmt = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long" });
  const wdFmt = new Intl.DateTimeFormat(locale, { weekday: "long" });
  const label = (n: number) => (lang === "it" ? `${n} ${n === 1 ? "contributo" : "contributi"}` : `${n} ${n === 1 ? "contribution" : "contributions"}`);

  return (
    <section id="attivita" className="gut mx-auto max-w-[1500px] pt-[clamp(2rem,4vw,3rem)] pb-[clamp(4rem,9vw,8rem)]">
      <SecHead index left={t.activity.label} right={t.activity.sub} />
      <div className="grid gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:items-end">
        <div>
          <p className="text-[clamp(1.3rem,1.9vw+.6rem,2rem)] leading-[1.2] font-light text-pretty">{t.activity.lead(github.total, days)}</p>
          <p className="mt-5 text-[.88rem] text-muted-foreground italic">{t.activity.note(fetched)}</p>
        </div>
        <Unveil className="min-w-0">
          <div ref={scroller} className="overflow-x-auto">
          <div className="min-w-[640px] font-sans">
            <HeatmapInteractionProvider>
              <HeatmapInteractionBoundary>
                <div className="flex w-full flex-col items-stretch gap-3">
                  <HeatmapChart className="w-full" data={data} layout="fluid" gap={3}>
                    <HeatmapCells />
                    <HeatmapXAxis locale={locale} />
                    <HeatmapTooltip formatLabel={(n) => label(n)} formatDate={(d) => dayFmt.format(d)} formatWeekday={(d) => wdFmt.format(d)} />
                  </HeatmapChart>
                  <HeatmapLegend lessLabel={t.activity.less} moreLabel={t.activity.more} />
                </div>
              </HeatmapInteractionBoundary>
            </HeatmapInteractionProvider>
          </div>
          </div>
        </Unveil>
      </div>
    </section>
  );
}

export function Story() {
  const { t } = useLang();
  return (
    <section id="storia" className="gut mx-auto max-w-[1500px] pt-[clamp(2rem,4vw,3rem)] pb-[clamp(4rem,9vw,8rem)]">
      <SecHead index left={t.story.label} right={t.story.place} />
      <div className="mb-[clamp(2.5rem,6vw,5rem)] grid items-end gap-[clamp(1.5rem,6vw,6rem)] md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <Unveil className="max-w-[16rem] md:max-w-[22rem]">
          <figure className="overflow-hidden rounded-[4px] border border-border bg-[#dfe4dc]">
            <img
              src="assets/img/cristian.webp"
              srcSet="assets/img/cristian-440.webp 440w, assets/img/cristian.webp 880w"
              sizes="(max-width:900px) 16rem, 22rem"
              width={880}
              height={1100}
              loading="lazy"
              decoding="async"
              alt="Cristian Principi"
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>
        </Unveil>
        <p className="max-w-[24em] text-[clamp(1.3rem,1.9vw+.6rem,2.2rem)] leading-[1.25] font-light text-pretty">{t.story.lead}</p>
      </div>
      <ol className="border-t border-border">
        {t.story.rows.map(([year, title, desc]) => (
          <li key={year} className="grid gap-1 border-b border-border py-4 text-[.9rem] md:grid-cols-[7rem_minmax(0,1fr)_minmax(0,2fr)] md:items-baseline md:gap-5">
            <span className="num">{year}</span>
            <b className="font-sans text-[.78rem] font-medium tracking-[.14em] uppercase">{title}</b>
            <i className="text-muted-foreground">{desc}</i>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Servizi: elenco a due colonne disuguali, il primo servizio in evidenza (niente griglia di card uguali). */
export function Services() {
  const { t } = useLang();
  const [first, ...rest] = t.services.items;
  return (
    <section id="servizi" data-dark className="dark bg-forest text-on-dark">
      <div className="gut mx-auto max-w-[1500px] pt-4 pb-[clamp(4rem,9vw,8rem)]">
        <SecHead index dark left={t.services.label} right={t.services.sub} />
        <div className="grid gap-[clamp(2rem,6vw,6rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <span className="num">01</span>
            <h3 className="mt-4 mb-4 text-[clamp(1.9rem,3vw+.5rem,3.2rem)] leading-[1.05] font-light">{first[0]}</h3>
            <p className="max-w-[26em] text-[1.05rem] text-on-dark/70">{first[1]}</p>
          </div>
          <ul className="border-t border-on-dark/15">
            {rest.map(([title, desc], i) => (
              <li key={title} className="grid gap-1 border-b border-on-dark/15 py-5 sm:grid-cols-[2.4rem_minmax(0,1fr)_minmax(0,1.4fr)] sm:items-baseline sm:gap-5">
                <span className="num">{String(i + 2).padStart(2, "0")}</span>
                <h3 className="text-[1.2rem] leading-tight font-normal">{title}</h3>
                <p className="text-[.92rem] text-on-dark/62">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const data = new FormData(f);
    if (data.get("botcheck")) return;
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const emailOk = (f.elements.namedItem("email") as HTMLInputElement).checkValidity();
    if (!name || !message || !email || !emailOk) {
      setStatus(c.fill);
      return;
    }
    setBusy(true);
    setStatus(c.sending);
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: `Portfolio: ${name}`, name, email, message }),
      });
      const j = await r.json();
      if (!j.success) throw new Error();
      setStatus(c.ok);
      f.reset();
    } catch {
      setStatus(c.err);
    } finally {
      setBusy(false);
    }
  }

  const field = "border-0 border-b border-border bg-transparent py-2 font-serif text-base text-ink transition-colors duration-150 outline-none focus:border-leaf rounded-none";
  const lab = "flex flex-col gap-1.5";
  const labT = "eyebrow";

  return (
    <section id="contatti" className="gut mx-auto grid max-w-[1500px] gap-[clamp(2.5rem,8vw,8rem)] py-[clamp(5rem,11vw,10rem)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div>
        <p className="eyebrow" data-index="">
          {c.label}
        </p>
        <h2 className="mt-5 mb-9 text-[clamp(1.9rem,3.6vw+.5rem,3.8rem)] leading-[1.06] font-light tracking-[-.015em] text-balance">
          {c.title} <em className="text-leaf">{c.titleEm}</em>
        </h2>
        <p className="flex flex-wrap gap-x-8 gap-y-3 text-[.95rem]">
          <a className="link-u !font-serif !text-[.95rem] !tracking-[.02em] !normal-case" href="mailto:cristianprincipi01@gmail.com">
            cristianprincipi01@gmail.com
          </a>
          <a className="link-u !font-serif !text-[.95rem] !tracking-[.02em] !normal-case" href="tel:+393925595349">
            +39 392 559 5349
          </a>
        </p>
        <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          <a className="link-u" href="https://www.linkedin.com/in/cristian-principi-944686242/" target="_blank" rel="noopener">
            LinkedIn →
          </a>
          <a className="link-u" href="https://github.com/CristianPrincipi" target="_blank" rel="noopener">
            GitHub →
          </a>
          <a className="link-u" href={c.cvHref} target="_blank" rel="noopener">
            {c.cv} →
          </a>
        </p>
      </div>
      <form className="flex flex-col gap-6" noValidate onSubmit={submit}>
        <label className={lab}>
          <span className={labT}>{c.name}</span>
          <input className={field} name="name" type="text" autoComplete="name" required />
        </label>
        <label className={lab}>
          <span className={labT}>{c.email}</span>
          <input className={field} name="email" type="email" autoComplete="email" required />
        </label>
        <label className={lab}>
          <span className={labT}>{c.msg}</span>
          <textarea className={`${field} resize-y`} name="message" rows={4} required />
        </label>
        <input type="checkbox" name="botcheck" className="absolute -left-[9999px] opacity-0" tabIndex={-1} autoComplete="off" aria-hidden />
        <div className="flex flex-wrap items-center gap-5">
          <motion.button
            type="submit"
            disabled={busy}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.12 }}
            className="cursor-pointer bg-forest px-9 py-4 font-sans text-[.68rem] font-medium tracking-[.2em] text-on-dark uppercase transition-colors duration-150 hover:bg-leaf disabled:cursor-default disabled:opacity-50"
          >
            {c.send}
          </motion.button>
          <p role="status" aria-live="polite" className="text-[.9rem] text-muted-foreground italic">
            {status}
          </p>
        </div>
      </form>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="gut mx-auto flex max-w-[1500px] flex-wrap justify-between gap-x-8 gap-y-3 border-t border-border pt-6 pb-8 font-sans text-[.66rem] tracking-[.16em] text-muted-foreground uppercase">
      <span>© 2026 Cristian Principi</span>
      <span>{t.foot.made}</span>
      <a className="hover:text-leaf" href="#top">
        {t.foot.top}
      </a>
    </footer>
  );
}
