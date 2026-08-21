import { useDemo } from "@/context";
import { REVISIONS } from "@/data";
import { Cite } from "@/components/Badges";
import { cn } from "@/lib/cn";

const STATUS: Record<string, string> = {
  obsolete: "Obsolete",
  engineering: "Engineering",
  production: "Production",
};

export function HistoryTab() {
  const { revisionId, setRevisionId, openEvidence } = useDemo();
  const rev = REVISIONS.find((r) => r.id === revisionId) ?? REVISIONS[2];
  const idx = REVISIONS.findIndex((r) => r.id === rev.id);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header>
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-2">
          History
        </p>
        <h1 className="mt-1 text-[26px] font-semibold tracking-tight text-ink">
          What shipped, and why it changed.
        </h1>
        <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-body">
          Helios-200 has three design revisions. Click one to see the tapeout contents,
          the issue that forced it, and who owned the work — then open the source.
        </p>
      </header>

      <ol className="grid gap-2 sm:grid-cols-3">
        {REVISIONS.map((r, i) => {
          const active = r.id === rev.id;
          return (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => setRevisionId(r.id)}
                className={cn(
                  "w-full rounded-xl border px-4 py-3 text-left transition-colors",
                  active
                    ? "border-accent bg-accent-soft shadow-sm"
                    : "border-line bg-panel hover:border-line-strong",
                )}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[15px] font-semibold text-ink">{r.name}</span>
                  <span className="text-[11px] text-muted">{r.date}</span>
                </div>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-muted">
                  {STATUS[r.status]} · {r.tapeout}
                </p>
                <p className="mt-2 hidden text-[11px] text-muted sm:block">
                  {i === 0 ? "First silicon" : i === 1 ? "Then the PSRR fail" : "Current production"}
                </p>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-xl border border-line bg-panel p-5 shadow-sm">
          <h2 className="text-[15px] font-semibold text-ink">
            {rev.name} · {rev.tapeout}
          </h2>
          <p className="mt-1 text-[13.5px] leading-relaxed text-body">{rev.summary}</p>

          {(rev.causedBy || rev.fixedBy) && (
            <div className="mt-4 flex flex-col gap-2">
              {rev.causedBy && (
                <p className="rounded-lg border border-rose-200 bg-rose-50/70 px-3 py-2 text-[13px] text-ink">
                  <span className="font-semibold text-danger">Caused by</span>{" "}
                  <span className="mono">{rev.causedBy.issue}</span> — {rev.causedBy.title}
                  <Cite n={1} onClick={() => openEvidence(rev.causedBy!.evidenceId)} />
                </p>
              )}
              {rev.fixedBy && (
                <p className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-[13px] text-ink">
                  <span className="font-semibold text-ok">Fixed by</span>{" "}
                  <span className="mono">{rev.fixedBy.eco}</span> — {rev.fixedBy.title}
                  <Cite n={2} onClick={() => openEvidence(rev.fixedBy!.evidenceId)} />
                </p>
              )}
            </div>
          )}

          <h3 className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-muted">
            What entered this tapeout
          </h3>
          <p className="text-[12px] text-muted">Click a version to open its source.</p>
          <table className="mt-2 w-full text-left text-[13px]">
            <thead>
              <tr className="text-[11px] uppercase tracking-wide text-muted">
                <th className="pb-1.5 font-medium">Block</th>
                <th className="pb-1.5 font-medium">Name</th>
                <th className="pb-1.5 font-medium">Version</th>
              </tr>
            </thead>
            <tbody>
              {rev.contents.map((row) => (
                <tr key={row.name} className="border-t border-line">
                  <td className="py-2 text-muted">{row.kind}</td>
                  <td className="mono py-2">{row.name}</td>
                  <td className="py-2">
                    <button
                      type="button"
                      onClick={() => openEvidence(row.evidenceId)}
                      className="mono text-accent-2 hover:underline"
                    >
                      {row.version}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <aside className="flex flex-col gap-4">
          <section className="rounded-xl border border-line bg-panel p-5 shadow-sm">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Owners at this revision
            </h3>
            <ul className="mt-3 space-y-2.5">
              {rev.owners.map((o) => (
                <li key={o.role} className="flex items-baseline justify-between gap-3">
                  <div>
                    <p className="text-[13.5px] font-medium text-ink">{o.name}</p>
                    <p className="text-[12px] text-muted">{o.role}</p>
                  </div>
                  {o.until ? (
                    <span className="text-[11px] font-medium text-warn">Left {o.until}</span>
                  ) : (
                    <span className="text-[11px] font-medium text-ok">Current</span>
                  )}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => openEvidence("ev-owner")}
              className="mt-3 text-[12px] font-medium text-accent-2 hover:underline"
            >
              Ownership record
            </button>
          </section>

          <section className="rounded-xl border border-line bg-panel p-5 shadow-sm">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Reading order for a newcomer
            </h3>
            <ol className="mt-3 space-y-2 text-[13px] text-body">
              <li>1. Current schematic AFE_TOP v3.2 — not the shared-drive copy.</li>
              <li>2. ISS-441 and ECO-1042, so Rev C makes sense.</li>
              <li>3. The contested SNR result on Rev C silicon.</li>
            </ol>
            <p className="mt-3 text-[12px] text-muted">
              Step {idx + 1} of 3 in the family line.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
