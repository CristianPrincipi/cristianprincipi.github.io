/* The Office: le corsie degli agenti (Kokonut AI Agent Lanes), il budget della finestra di 5 ore
   (Bklit Gauge) e l'approvazione prima di pubblicare (Kokonut AI Tool Approval). */
import { motion, useInView } from "motion/react";
import { useMemo, useRef, useState } from "react";
import { Gauge } from "@/components/charts/gauge";
import AIAgentLanes, { type AgentLane } from "@/components/kokonutui/ai-agent-lanes";
import AIToolApproval, { type ToolCall } from "@/components/kokonutui/ai-tool-approval";
import { useLang } from "@/lib/lang";
import { SecHead } from "./Mission";

// Soglie vere del governatore (README di The Office, plans/pro.yaml)
const ZONES = [
  { from: 0, to: 70, color: "#448361" },
  { from: 70, to: 85, color: "#c9a227" },
  { from: 85, to: 92, color: "#c46a2b" },
  { from: 92, to: 100, color: "#a33a2b" },
] as const;
// Uso della finestra alla fine della sessione ricostruita (stesso valore del sito classico)
const SESSION_USE = 38;

export function Office() {
  const { t, lang } = useLang();
  const o = t.office;

  const lanes: AgentLane[] = useMemo(
    () => [
      {
        id: "michael",
        name: "Michael",
        steps: [
          { tool: "think", label: o.lanes.michael.split, start: 0, end: 1.6, result: o.lanes.michael.splitR },
          { tool: "write", label: o.lanes.michael.report, start: 11.2, end: 14 },
        ],
      },
      {
        id: "pam",
        name: "Pam",
        summary: o.lanes.sumPam,
        steps: [
          { tool: "read", label: o.lanes.pam.brief, start: 1.8, end: 4.6, result: o.lanes.pam.briefR },
          { tool: "think", label: o.lanes.pam.review, start: 8.8, end: 11, result: o.lanes.pam.reviewR },
        ],
      },
      {
        id: "kelly",
        name: "Kelly",
        summary: o.lanes.sumKelly,
        steps: [
          { tool: "search", label: "README · David, Steady, StillNote", start: 2.2, end: 3.8 },
          { tool: "write", label: o.lanes.kelly.draft, start: 4, end: 8.6, result: o.lanes.kelly.draftR },
        ],
      },
    ],
    [o]
  );

  return (
    <section data-dark className="dark bg-forest py-[clamp(4rem,9vw,8rem)] text-on-dark">
      <div className="gut mx-auto max-w-[1500px]">
        <SecHead dark left={`02 · ${o.kind}`} right={o.priv} />

        <div className="grid gap-[clamp(2rem,5vw,5rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="min-w-0">
            {/* key: rimonta con la lingua, così i testi delle corsie cambiano */}
            <AIAgentLanes key={lang} task={o.task} lanes={lanes} answer={o.answer} labels={o.lanesUi} className="max-w-none" />
            <p className="mt-4 text-[.95rem] italic text-on-dark/60">{o.note}</p>
          </div>

          <div className="min-w-0">
            <h2 data-index="" className="text-[clamp(2.2rem,3.4vw+.6rem,3.6rem)] leading-none font-normal tracking-[-.01em]">The Office</h2>
            <p className="mt-5 text-[.98rem] text-pretty text-on-dark/85">{o.desc}</p>
            <ul className="mt-6 border-t border-on-dark/15 text-[.86rem]">
              {o.facts.map((f) => (
                <li key={f} className="border-b border-on-dark/15 py-2.5 text-on-dark/65">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)] grid gap-[clamp(2rem,5vw,5rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Budget label={o.budget} zones={o.zones} />
          <Approval />
        </div>
      </div>
    </section>
  );
}

function Budget({ label, zones }: { label: string; zones: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} className="min-w-0">
      <p className="eyebrow">{label}</p>
      <div className="mx-auto mt-2 max-w-[20rem]">
        {seen ? (
          <Gauge
            value={SESSION_USE}
            centerValue={SESSION_USE}
            suffix="%"
            defaultLabel="open"
            totalNotches={44}
            zones={ZONES.map((z) => ({ from: z.from, to: z.to, color: z.color }))}
            activeFill="#8fd0a8"
            inactiveFill="rgba(232,239,230,.14)"
          />
        ) : (
          <div className="aspect-[2/1]" />
        )}
      </div>
      <ul className="mt-3 grid grid-cols-4 font-mono text-[.66rem] tracking-wide text-on-dark/70">
        {zones.map((z, i) => (
          <li key={z} className="border-t-2 pt-1.5" style={{ borderColor: ZONES[i].color }}>
            {z}
            <span className="block text-on-dark/45">
              {i === 0 ? "< 70%" : i === 3 ? "≥ 92%" : `${ZONES[i].from}–${ZONES[i].to}%`}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Approval() {
  const { t, lang } = useLang();
  const a = t.office.approval;
  const [state, setState] = useState<ToolCall["state"]>("approval-requested");
  const [round, setRound] = useState(0);

  const call: ToolCall = {
    id: `publish-${round}`,
    tool: "publish",
    title: a.title,
    input: { file: "linkedin_batch2.md", draft: "1 / 4", by: "Kelly → Pam" },
    reason: a.reason,
    destructive: true,
    state,
    output: state === "output-available" ? [a.done] : state === "output-denied" ? [a.denied] : undefined,
  };

  return (
    <div className="min-w-0">
      <p className="eyebrow">{t.office.approvalHead}</p>
      <p className="mt-2 mb-4 text-[.95rem] italic text-on-dark/65">{t.office.approvalHint}</p>
      <AIToolApproval
        key={`${lang}-${round}`}
        calls={[call]}
        labels={t.office.approvalUi}
        className="max-w-lg"
        onRespond={(_, ok) => {
          setState("approval-responded");
          setTimeout(() => setState(ok ? "output-available" : "output-denied"), 900);
        }}
      />
      {(state === "output-available" || state === "output-denied") && (
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="link-u mt-5 cursor-pointer"
          onClick={() => {
            setState("approval-requested");
            setRound((r) => r + 1);
          }}
        >
          {a.again} ↺
        </motion.button>
      )}
    </div>
  );
}
