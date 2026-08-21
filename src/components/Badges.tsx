import { cn } from "@/lib/cn";
import type { EcoState, EvidenceClass, Verdict } from "@/types";

const CLASS_STYLES: Record<EvidenceClass, string> = {
  specified: "bg-sky-50 text-sky-800 border-sky-200",
  simulated: "bg-violet-50 text-violet-800 border-violet-200",
  measured: "bg-teal-50 text-teal-800 border-teal-200",
  issue: "bg-rose-50 text-rose-800 border-rose-200",
  eco: "bg-amber-50 text-amber-900 border-amber-200",
  waiver: "bg-orange-50 text-orange-800 border-orange-200",
  informal: "bg-slate-100 text-slate-600 border-slate-200",
};

export function ClassBadge({ value }: { value: EvidenceClass }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
        CLASS_STYLES[value],
      )}
    >
      {value}
    </span>
  );
}

const VERDICT_STYLES: Record<Verdict, string> = {
  ok: "bg-ok-bg text-ok",
  warn: "bg-warn-bg text-warn",
  danger: "bg-danger-bg text-danger",
  unknown: "bg-unknown-bg text-unknown",
  contested: "bg-danger-bg text-danger",
};

const VERDICT_LABEL: Record<Verdict, string> = {
  ok: "Pass",
  warn: "Watch",
  danger: "Fail",
  unknown: "Unknown",
  contested: "Contested",
};

export function VerdictBadge({ value, label }: { value: Verdict; label?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px] font-semibold",
        VERDICT_STYLES[value],
      )}
    >
      {label ?? VERDICT_LABEL[value]}
    </span>
  );
}

const ECO_STYLES: Record<EcoState, string> = {
  applied: "bg-ok-bg text-ok",
  not_applied: "bg-warn-bg text-warn",
  waived: "bg-orange-50 text-orange-800",
  unknown: "bg-unknown-bg text-unknown",
};

const ECO_LABEL: Record<EcoState, string> = {
  applied: "Applied",
  not_applied: "Not applied",
  waived: "Waived",
  unknown: "Unknown",
};

export function EcoBadge({ value }: { value: EcoState }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px] font-semibold",
        ECO_STYLES[value],
      )}
    >
      {ECO_LABEL[value]}
    </span>
  );
}

export function Cite({
  n,
  onClick,
}: {
  n: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Open source evidence"
      className="mx-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-sm bg-accent-soft px-1 align-super text-[10px] font-semibold text-accent-2 hover:bg-accent hover:text-on-accent"
    >
      {n}
    </button>
  );
}
