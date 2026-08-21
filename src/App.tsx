import { Compass } from "lucide-react";
import { FAMILY } from "./data";
import { useDemo } from "./context";
import { AskTab } from "./tabs/AskTab";
import { HistoryTab } from "./tabs/HistoryTab";
import { CompareTab } from "./tabs/CompareTab";
import { CoverageTab } from "./tabs/CoverageTab";
import { EvidenceDrawer } from "./components/EvidenceDrawer";
import { cn } from "./lib/cn";
import type { TabId } from "./types";

const TABS: { id: TabId; label: string; hint: string }[] = [
  { id: "ask", label: "Ask", hint: "Evidence-backed answers" },
  { id: "history", label: "History", hint: "Revisions and tapeouts" },
  { id: "compare", label: "Compare", hint: "Spec · sim · silicon" },
  { id: "coverage", label: "Coverage", hint: "ECOs and gaps" },
];

export default function App() {
  const { tab, setTab } = useDemo();

  return (
    <div className="page-bg flex min-h-full flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-panel/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-b from-accent to-accent-2 text-on-accent shadow-sm">
              <Compass size={16} />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="text-[14px] font-semibold tracking-tight text-ink">
                CraftIP <span className="text-accent-2">Compass</span>
              </p>
              <p className="truncate text-[11px] text-muted">
                {FAMILY.name} family · {FAMILY.focus} · {FAMILY.currentRev}
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-medium text-muted">
            UI demo · synthetic data
          </span>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 px-5">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "-mb-px border-b-2 px-3 py-2.5 text-left transition-colors",
                  active
                    ? "border-accent text-ink"
                    : "border-transparent text-muted hover:text-ink",
                )}
              >
                <span className="block text-[13.5px] font-semibold">{t.label}</span>
                <span className="hidden text-[11px] font-normal text-muted sm:block">
                  {t.hint}
                </span>
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8">
        {tab === "ask" && <AskTab />}
        {tab === "history" && <HistoryTab />}
        {tab === "compare" && <CompareTab />}
        {tab === "coverage" && <CoverageTab />}
      </main>

      <footer className="border-t border-line px-5 py-3 text-center text-[11px] text-muted">
        Analog Craft · CraftIP Compass · Helios is a synthetic product family for this
        demonstration. No live services or customer data.
      </footer>

      <EvidenceDrawer />
    </div>
  );
}
