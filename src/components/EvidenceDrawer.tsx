import { X } from "lucide-react";
import { useDemo } from "@/context";
import { ClassBadge } from "./Badges";

export function EvidenceDrawer() {
  const { evidence, closeEvidence } = useDemo();
  if (!evidence) return null;

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <button
        type="button"
        aria-label="Close evidence"
        className="absolute inset-0 bg-slate-900/25"
        onClick={closeEvidence}
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-line bg-panel shadow-2xl">
        <header className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
              Source evidence
            </p>
            <h2 className="mt-1 text-[15px] font-semibold leading-snug text-ink">
              {evidence.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeEvidence}
            className="rounded-md p-1 text-muted hover:bg-surface hover:text-ink"
          >
            <X size={16} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="flex flex-wrap gap-2">
            <ClassBadge value={evidence.evidenceClass} />
            {evidence.authority === "disputed" && (
              <span className="rounded-md bg-danger-bg px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-danger">
                Disputed
              </span>
            )}
            <span className="rounded-md bg-surface px-1.5 py-0.5 text-[10px] font-medium text-muted">
              {evidence.processingVersion}
            </span>
          </div>

          <dl className="mt-4 grid grid-cols-[88px_1fr] gap-y-2 text-[12px]">
            <dt className="text-muted">System</dt>
            <dd className="text-body">{evidence.sourceSystem}</dd>
            <dt className="text-muted">Location</dt>
            <dd className="mono text-body">{evidence.location}</dd>
            <dt className="text-muted">Date</dt>
            <dd className="text-body">{evidence.date}</dd>
            <dt className="text-muted">Page</dt>
            <dd className="text-body">
              {evidence.page} of {evidence.pageCount}
            </dd>
          </dl>

          <div className="doc-page mt-5 overflow-hidden rounded-lg border border-line">
            <div className="flex items-center justify-between border-b border-line/80 bg-white/70 px-3 py-1.5 text-[10px] text-muted">
              <span className="mono">{evidence.location}</span>
              <span>
                p. {evidence.page} / {evidence.pageCount}
              </span>
            </div>
            <div className="space-y-2 px-4 py-5">
              <div className="h-2 w-5/6 rounded-sm bg-slate-200/80" />
              <div className="h-2 w-2/3 rounded-sm bg-slate-200/70" />
              <div className="h-2 w-3/4 rounded-sm bg-slate-200/70" />
              <blockquote className="rounded-md border border-accent/30 bg-accent-soft/80 px-3 py-2.5 text-[12.5px] leading-relaxed text-ink">
                {evidence.excerpt}
              </blockquote>
              <div className="h-2 w-4/5 rounded-sm bg-slate-200/70" />
              <div className="h-2 w-1/2 rounded-sm bg-slate-200/60" />
              <div className="h-2 w-2/3 rounded-sm bg-slate-200/60" />
            </div>
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-muted">
            Every claim in this demo resolves to a document, page, and processing version.
            Disputed claims stay visible with both sources.
          </p>
        </div>
      </aside>
    </div>
  );
}
