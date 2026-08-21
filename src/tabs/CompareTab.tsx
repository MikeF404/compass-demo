import { PARAMS, DIFF_B_C } from "@/data";
import { useDemo } from "@/context";
import { Cite, VerdictBadge } from "@/components/Badges";
import { cn } from "@/lib/cn";

export function CompareTab() {
  const { openEvidence } = useDemo();

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header>
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-2">
          Compare
        </p>
        <h1 className="mt-1 text-[26px] font-semibold tracking-tight text-ink">
          Spec, simulation, and silicon — side by side.
        </h1>
        <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-body">
          Electrical engineers get the numbers. Everyone else gets the verdict. When
          sources disagree, Compass shows both rather than averaging them away.
        </p>
      </header>

      <section className="rounded-xl border border-line bg-panel p-5 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-[15px] font-semibold text-ink">Rev B → Rev C</h2>
          <p className="text-[12px] text-muted">From design reviews, ECOs, and file metadata</p>
        </div>
        <ul className="mt-3 divide-y divide-line">
          {DIFF_B_C.map((row) => (
            <li key={row.area} className="flex flex-wrap items-baseline justify-between gap-2 py-2.5">
              <div>
                <p className="text-[13px] font-semibold text-ink">{row.area}</p>
                <p className="text-[12.5px] text-body">{row.change}</p>
              </div>
              <p className="mono text-[12px] text-muted">
                {row.from}
                <span className="mx-1.5 text-accent">→</span>
                {row.to}
                <Cite n={1} onClick={() => openEvidence(row.evidenceId)} />
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="overflow-hidden rounded-xl border border-line bg-panel shadow-sm">
        <div className="border-b border-line px-5 py-3">
          <h2 className="text-[15px] font-semibold text-ink">Helios-200 Rev C parameters</h2>
          <p className="text-[12.5px] text-muted">
            Click any number to open the page it was extracted from.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-[13px]">
            <thead>
              <tr className="border-b border-line bg-surface/80 text-[11px] uppercase tracking-wide text-muted">
                <th className="px-5 py-2.5 font-medium">Parameter</th>
                <th className="px-3 py-2.5 font-medium">Conditions</th>
                <th className="px-3 py-2.5 font-medium">Spec</th>
                <th className="px-3 py-2.5 font-medium">Simulated</th>
                <th className="px-3 py-2.5 font-medium">Silicon</th>
                <th className="px-5 py-2.5 font-medium">Verdict</th>
              </tr>
            </thead>
            <tbody>
              {PARAMS.map((row) => (
                <tr
                  key={row.name + row.conditions}
                  className={cn(
                    "border-b border-line last:border-0",
                    row.verdict === "contested" && "bg-rose-50/40",
                  )}
                >
                  <td className="px-5 py-3">
                    <p className="font-semibold text-ink">{row.name}</p>
                    {row.note && (
                      <p className="mt-0.5 max-w-[220px] text-[11.5px] leading-snug text-muted">
                        {row.note}
                      </p>
                    )}
                  </td>
                  <td className="px-3 py-3 text-[12px] text-muted">{row.conditions}</td>
                  <NumCell
                    value={row.spec}
                    unit={row.unit}
                    onClick={() => openEvidence(row.specEv)}
                  />
                  <NumCell
                    value={row.sim}
                    unit={row.unit}
                    onClick={() => openEvidence(row.simEv)}
                  />
                  <NumCell
                    value={row.silicon}
                    unit={row.unit}
                    emphasize={row.verdict === "contested"}
                    onClick={() => openEvidence(row.siEv)}
                  />
                  <td className="px-5 py-3">
                    <VerdictBadge value={row.verdict} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function NumCell({
  value,
  unit,
  onClick,
  emphasize,
}: {
  value: string;
  unit: string;
  onClick: () => void;
  emphasize?: boolean;
}) {
  return (
    <td className="px-3 py-3">
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "mono text-left hover:text-accent-2 hover:underline",
          emphasize ? "font-semibold text-danger" : "text-ink",
        )}
      >
        {value}
        <span className="ml-1 text-[11px] font-normal text-muted">{unit}</span>
      </button>
    </td>
  );
}
