import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { ANSWERS, FALLBACK, SUGGESTED, matchAnswer } from "@/data";
import { useDemo } from "@/context";
import { Cite, VerdictBadge } from "@/components/Badges";
import type { Answer, AnswerBlock } from "@/types";
import { cn } from "@/lib/cn";

const TOOL_DELAY_MS = 420;

export function AskTab() {
  const { openEvidence, goTo } = useDemo();
  const [input, setInput] = useState("");
  const [phase, setPhase] = useState<"idle" | "tools" | "done">("idle");
  const [visibleTools, setVisibleTools] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);

  const pendingTools = answer?.tools ?? [];

  useEffect(() => {
    if (phase !== "tools" || !answer) return;
    if (visibleTools >= answer.tools.length) {
      const t = setTimeout(() => setPhase("done"), 280);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setVisibleTools((n) => n + 1), TOOL_DELAY_MS);
    return () => clearTimeout(t);
  }, [phase, visibleTools, answer]);

  function ask(question: string) {
    const q = question.trim();
    if (!q) return;
    const next = matchAnswer(q);
    setInput(q);
    setAnswer(next);
    setVisibleTools(0);
    setPhase("tools");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <div>
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-2">
          Ask Compass
        </p>
        <h1 className="mt-1 text-[28px] font-semibold tracking-tight text-ink">
          Every answer cites a source.
        </h1>
        <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-body">
          Ask what changed, what shipped, or whether a fix actually landed. Answers cite a
          document and a page — and they will say unknown rather than guess.
        </p>
      </div>

      <form onSubmit={onSubmit} className="relative">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Helios-200, ECO-1042, SNR, tapeout…"
          className="w-full rounded-xl border border-line bg-panel py-3.5 pl-4 pr-28 text-[14.5px] text-ink shadow-sm outline-none placeholder:text-muted-2 focus:border-accent"
        />
        <button
          type="submit"
          className="absolute right-1.5 top-1.5 inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-[13px] font-semibold text-on-accent hover:bg-accent-2"
        >
          Ask
          <ArrowRight size={14} />
        </button>
      </form>

      {phase === "idle" && <EmptyState onAsk={ask} />}

      {phase === "tools" && answer && (
        <div className="rise rounded-xl border border-line bg-panel px-5 py-4 shadow-sm">
          <p className="flex items-center gap-2 text-[12px] font-medium text-muted">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
            Calling typed tools — not browsing documents directly
          </p>
          <ul className="mt-3 space-y-1.5">
            {pendingTools.map((tool, i) => (
              <li
                key={tool}
                className={cn(
                  "mono text-[12.5px] transition-opacity",
                  i < visibleTools ? "text-ink" : "text-muted-2",
                )}
              >
                {i < visibleTools ? "→" : "·"} {tool}()
              </li>
            ))}
          </ul>
        </div>
      )}

      {phase === "done" && answer && (
        <article className="rise rounded-xl border border-line bg-panel p-5 shadow-sm">
          <p className="text-[12px] text-muted">{answer.question}</p>
          <p className="mt-2 text-[15.5px] leading-relaxed text-ink">{answer.summary}</p>

          <div className="mt-4 space-y-2">
            {answer.blocks.map((block, i) => (
              <BlockRow key={i} block={block} onCite={openEvidence} />
            ))}
          </div>

          {answer.id !== FALLBACK.id && answer.cta && (
            <button
              type="button"
              onClick={() => goTo(answer.cta!.tab, { revisionId: answer.cta!.revisionId })}
              className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-2 hover:text-accent"
            >
              {answer.cta.label}
              <ArrowRight size={14} />
            </button>
          )}

          <p className="mt-5 border-t border-line pt-3 text-[11px] text-muted">
            Tools used: {answer.tools.map((t) => `${t}()`).join(" · ")}
          </p>
        </article>
      )}
    </div>
  );
}

function BlockRow({
  block,
  onCite,
}: {
  block: AnswerBlock;
  onCite: (id: string) => void;
}) {
  if (block.kind === "text") {
    return <p className="text-[13.5px] leading-relaxed text-body">{block.text}</p>;
  }

  const tone =
    block.verdict === "contested" || block.verdict === "danger"
      ? "border-rose-200 bg-rose-50/60"
      : block.verdict === "warn"
        ? "border-amber-200 bg-amber-50/50"
        : block.verdict === "unknown"
          ? "border-slate-200 bg-slate-50"
          : "border-line bg-surface/80";

  return (
    <div className={cn("flex items-start justify-between gap-3 rounded-lg border px-3 py-2.5", tone)}>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
          {block.label}
        </p>
        <p className="mt-0.5 text-[13.5px] text-ink">
          {block.detail}
          {block.citations?.map((c) => (
            <Cite key={c.n} n={c.n} onClick={() => onCite(c.evidenceId)} />
          ))}
        </p>
      </div>
      {block.verdict && <VerdictBadge value={block.verdict} label={block.badge} />}
    </div>
  );
}

function EmptyState({ onAsk }: { onAsk: (q: string) => void }) {
  const featured = useMemo(() => ANSWERS.slice(0, 4), []);

  return (
    <div className="rise space-y-5">
      <div className="grid gap-3 sm:grid-cols-2">
        {featured.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => onAsk(a.question)}
            className="group rounded-xl border border-line bg-panel p-4 text-left shadow-sm transition-colors hover:border-accent/40 hover:bg-accent-soft/40"
          >
            <p className="text-[13.5px] font-semibold leading-snug text-ink">{a.question}</p>
            <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted">
              {a.summary}
            </p>
          </button>
        ))}
      </div>

      <div>
        <p className="mb-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted">
          <Sparkles size={12} />
          More questions this demo can answer
        </p>
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED.slice(4).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => onAsk(q)}
              className="rounded-full border border-line bg-panel px-3 py-1 text-[12px] text-body hover:border-accent hover:text-accent-2"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-dashed border-line px-4 py-3 text-[12.5px] text-muted">
        <Compass size={16} className="mt-0.5 shrink-0 text-accent" />
        <p>
          Compass is not a document dump and not a chatbot. It answers from extracted
          relationships — revisions, ECOs, measurements — and every number on screen
          opens the page it came from.
        </p>
      </div>
    </div>
  );
}
