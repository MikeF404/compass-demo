import { CHAR_CORNERS, CHAR_GRID, CHAR_TEMPS, ECO_TARGETS, FINDINGS } from "@/data";
import { useDemo } from "@/context";
import { EcoBadge } from "@/components/Badges";
import { cn } from "@/lib/cn";

const FINDING_TONE = {
  contradiction: "border-rose-200 bg-rose-50/50",
  stale: "border-amber-200 bg-amber-50/50",
  gap: "border-sky-200 bg-sky-50/50",
  ownership: "border-line bg-surface/70",
};

const FINDING_LABEL = {
  contradiction: "Contradiction",
  stale: "Stale",
  gap: "Coverage gap",
  ownership: "Ownership",
};

export function CoverageTab() {
  const { openEvidence } = useDemo();

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header>
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-2">
          Coverage
        </p>
        <h1 className="mt-1 text-[26px] font-semibold tracking-tight text-ink">
          Where the fix landed — and what was never tested.
        </h1>
        <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-body">
          Unknown is a first-class result. If an ECO does not name a product, Compass
          does not pretend the change applies. Missing characterization is missing, not a pass.
        </p>
      </header>

      <section className="rounded-xl border border-line bg-panel p-5 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-[15px] font-semibold text-ink">ECO-1042 coverage</h2>
            <p className="text-[12.5px] text-muted">
              Comparator bias / hysteresis trim · four-state verdict per product
            </p>
          </div>
          <button
            type="button"
            onClick={() => openEvidence("ev-eco")}
            className="text-[12px] font-medium text-accent-2 hover:underline"
          >
            Applicability statement
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {ECO_TARGETS.map((t) => (
            <button
              key={t.product}
              type="button"
              onClick={() => t.evidenceId && openEvidence(t.evidenceId)}
              className="rounded-lg border border-line px-3.5 py-3 text-left hover:border-accent/40"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-ink">{t.product}</p>
                <EcoBadge value={t.state} />
              </div>
              <p className="mt-1 text-[12px] text-muted">
                {t.revision !== "—" ? t.revision + " · " : ""}
                {t.note}
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-line bg-panel p-5 shadow-sm">
        <h2 className="text-[15px] font-semibold text-ink">
          Characterization coverage · Helios-200 Rev C
        </h2>
        <p className="text-[12.5px] text-muted">
          Required by CHAR-PLAN-200-C. Empty cells are missing observations, not unknown
          expectations.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-center text-[13px]">
            <thead>
              <tr>
                <th className="px-2 py-2 text-left text-[11px] font-medium uppercase tracking-wide text-muted">
                  Corner
                </th>
                {CHAR_TEMPS.map((t) => (
                  <th
                    key={t}
                    className="px-2 py-2 text-[11px] font-medium uppercase tracking-wide text-muted"
                  >
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CHAR_CORNERS.map((corner) => (
                <tr key={corner} className="border-t border-line">
                  <td className="px-2 py-2 text-left font-semibold text-ink">{corner}</td>
                  {CHAR_TEMPS.map((temp) => {
                    const cell = CHAR_GRID[corner][temp];
                    const clickable = Boolean(cell.evidenceId);
                    return (
                      <td key={temp} className="px-2 py-2">
                        <button
                          type="button"
                          disabled={!clickable && cell.state !== "missing"}
                          onClick={() => {
                            if (cell.evidenceId) openEvidence(cell.evidenceId);
                            else openEvidence("ev-testplan");
                          }}
                          className={cn(
                            "w-full rounded-md py-2 text-[12px] font-semibold",
                            cell.state === "measured" && "bg-ok-bg text-ok",
                            cell.state === "missing" && "bg-warn-bg text-warn",
                            cell.state === "not_applicable" && "bg-unknown-bg text-unknown",
                          )}
                        >
                          {cell.state === "measured"
                            ? "Measured"
                            : cell.state === "missing"
                              ? "Missing"
                              : "n/a"}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-[15px] font-semibold text-ink">What is stale, contradictory, or unsupported</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {FINDINGS.map((f) => (
            <article
              key={f.id}
              className={cn("rounded-xl border p-4 shadow-sm", FINDING_TONE[f.kind])}
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                {FINDING_LABEL[f.kind]}
              </p>
              <h3 className="mt-1 text-[14px] font-semibold text-ink">{f.title}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-body">{f.detail}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {f.evidenceIds.map((id, i) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => openEvidence(id)}
                    className="text-[12px] font-medium text-accent-2 hover:underline"
                  >
                    Source {i + 1}
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
