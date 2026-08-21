import { createContext, useContext, type ReactNode, useCallback, useMemo, useState } from "react";
import { getEvidence } from "./data";
import type { Evidence, TabId } from "./types";

type DemoContextValue = {
  tab: TabId;
  setTab: (tab: TabId) => void;
  revisionId: string;
  setRevisionId: (id: string) => void;
  evidence: Evidence | null;
  openEvidence: (id: string) => void;
  closeEvidence: () => void;
  goTo: (tab: TabId, opts?: { revisionId?: string }) => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [tab, setTab] = useState<TabId>("ask");
  const [revisionId, setRevisionId] = useState("rev-c");
  const [evidence, setEvidence] = useState<Evidence | null>(null);

  const openEvidence = useCallback((id: string) => {
    const ev = getEvidence(id);
    if (ev) setEvidence(ev);
  }, []);

  const closeEvidence = useCallback(() => setEvidence(null), []);

  const goTo = useCallback((next: TabId, opts?: { revisionId?: string }) => {
    if (opts?.revisionId) setRevisionId(opts.revisionId);
    setTab(next);
  }, []);

  const value = useMemo(
    () => ({
      tab,
      setTab,
      revisionId,
      setRevisionId,
      evidence,
      openEvidence,
      closeEvidence,
      goTo,
    }),
    [tab, revisionId, evidence, openEvidence, closeEvidence, goTo],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
