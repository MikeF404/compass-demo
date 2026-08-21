export type TabId = "ask" | "history" | "compare" | "coverage";

export type EvidenceClass =
  | "specified"
  | "simulated"
  | "measured"
  | "issue"
  | "eco"
  | "waiver"
  | "informal";

export type Verdict = "ok" | "warn" | "danger" | "unknown" | "contested";

export type EcoState = "applied" | "not_applied" | "waived" | "unknown";

export type Evidence = {
  id: string;
  title: string;
  sourceSystem: string;
  location: string;
  date: string;
  page: number;
  pageCount: number;
  evidenceClass: EvidenceClass;
  processingVersion: string;
  excerpt: string;
  authority: "accepted" | "disputed" | "informal";
};

export type CitationRef = {
  n: number;
  evidenceId: string;
};

export type AnswerBlock = {
  kind: "text" | "fact" | "callout";
  text?: string;
  label?: string;
  detail?: string;
  verdict?: Verdict;
  badge?: string;
  citations?: CitationRef[];
};

export type Answer = {
  id: string;
  question: string;
  tools: string[];
  summary: string;
  blocks: AnswerBlock[];
  cta?: { tab: TabId; label: string; revisionId?: string; ecoId?: string };
};

export type Revision = {
  id: string;
  name: string;
  date: string;
  status: "obsolete" | "engineering" | "production";
  summary: string;
  tapeout?: string;
  causedBy?: { issue: string; title: string; evidenceId: string };
  fixedBy?: { eco: string; title: string; evidenceId: string };
  contents: { kind: string; name: string; version: string; evidenceId: string }[];
  owners: { role: string; name: string; until?: string }[];
};

export type DiffRow = {
  area: string;
  change: string;
  from?: string;
  to?: string;
  evidenceId: string;
};

export type ParamRow = {
  name: string;
  conditions: string;
  unit: string;
  spec: string;
  sim: string;
  silicon: string;
  verdict: Verdict;
  note?: string;
  specEv: string;
  simEv: string;
  siEv: string;
};

export type EcoTarget = {
  product: string;
  revision: string;
  state: EcoState;
  note: string;
  evidenceId?: string;
};

export type CharCell = {
  state: "measured" | "missing" | "not_applicable";
  evidenceId?: string;
};

export type Finding = {
  id: string;
  kind: "contradiction" | "stale" | "gap" | "ownership";
  title: string;
  detail: string;
  evidenceIds: string[];
};
