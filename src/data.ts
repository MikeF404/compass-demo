import type {
  Answer,
  CharCell,
  DiffRow,
  EcoTarget,
  Evidence,
  Finding,
  ParamRow,
  Revision,
} from "./types";

export const FAMILY = {
  name: "Helios",
  focus: "Helios-200",
  tagline: "14-bit, 80 MSPS analog front-end for industrial machine vision",
  process: "180 nm CMOS",
  currentRev: "Rev C",
};

export const EVIDENCE: Record<string, Evidence> = {
  "ev-spec": {
    id: "ev-spec",
    title: "Helios-200 Electrical Specification",
    sourceSystem: "PDM · /specs/helio-200",
    location: "HELIO-200-SPEC-C.pdf",
    date: "2024-08-02",
    page: 11,
    pageCount: 42,
    evidenceClass: "specified",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "SNR shall be ≥ 78 dB at 80 MSPS, 25 °C, typical process, −1 dBFS, 10 MHz input. PSRR shall be ≥ 60 dB from 1 kHz to 10 MHz across the industrial temperature range, including +125 °C.",
  },
  "ev-sim": {
    id: "ev-sim",
    title: "Rev C pre-tapeout simulation summary",
    sourceSystem: "CAD archive · sim/helio-200/revC",
    location: "SIM-200-C-SNR.pdf",
    date: "2024-09-18",
    page: 7,
    pageCount: 28,
    evidenceClass: "simulated",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "Typical-typical, 25 °C, 80 MSPS: SNR = 79.4 dB. Slow-slow, 125 °C: SNR = 77.1 dB, PSRR = 64.2 dB. Comparator bias set per ECO-1042.",
  },
  "ev-si-snr": {
    id: "ev-si-snr",
    title: "Rev C characterization report — SNR",
    sourceSystem: "Char lab · HELIO-200-CHAR-C",
    location: "CHAR-200-REVC.pdf",
    date: "2025-02-11",
    page: 14,
    pageCount: 48,
    evidenceClass: "measured",
    processingVersion: "pv-14",
    authority: "disputed",
    excerpt:
      "Lot A, typical units, 25 °C, 80 MSPS, −1 dBFS: SNR mean 76.8 dB (n=24). Two units below 76.0 dB. Does not meet the 78 dB specification limit. See also SIM-200-C-SNR which predicted 79.4 dB under the same conditions.",
  },
  "ev-si-psrr": {
    id: "ev-si-psrr",
    title: "Rev C characterization report — PSRR",
    sourceSystem: "Char lab · HELIO-200-CHAR-C",
    location: "CHAR-200-REVC.pdf",
    date: "2025-02-11",
    page: 21,
    pageCount: 48,
    evidenceClass: "measured",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "PSRR at 125 °C, 100 kHz: mean 67.1 dB (n=18). All units above 60 dB. Confirms ECO-1042 comparator bias change recovered the Rev B hot-PSRR fail.",
  },
  "ev-si-revb": {
    id: "ev-si-revb",
    title: "Rev B characterization — PSRR fail",
    sourceSystem: "Char lab · HELIO-200-CHAR-B",
    location: "CHAR-200-REVB.pdf",
    date: "2023-11-04",
    page: 19,
    pageCount: 36,
    evidenceClass: "measured",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "PSRR at 125 °C fails the 60 dB limit on 11 of 20 units (mean 54.8 dB). Fail signature tracks comparator tail current starvation. Opened as ISS-441.",
  },
  "ev-issue": {
    id: "ev-issue",
    title: "ISS-441 · PSRR fail at 125 °C",
    sourceSystem: "Jira · analog-helio",
    location: "ISS-441",
    date: "2023-11-09",
    page: 1,
    pageCount: 1,
    evidenceClass: "issue",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "Root cause: comparator bias current too low at hot, collapsing hysteresis. Affects Helios-200 Rev B and Helios-160 Rev A. Fix tracked as ECO-1042. Does not apply to Helios-80 (different comparator).",
  },
  "ev-eco": {
    id: "ev-eco",
    title: "ECO-1042 · Comparator bias / hysteresis trim",
    sourceSystem: "PLM · change board",
    location: "ECO-1042-CLOSURE.pdf",
    date: "2024-06-21",
    page: 2,
    pageCount: 6,
    evidenceClass: "eco",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "Scope: Helios-200 and Helios-160 product branches. Increase comparator tail current 18% and add metal-programmable hysteresis. Mandatory on the next tapeout of named products. Helios-Lite is not in scope (statement of applicability ends here).",
  },
  "ev-eco-200": {
    id: "ev-eco-200",
    title: "Helios-200 Rev C release manifest",
    sourceSystem: "PDM · releases",
    location: "RM-200-C.txt",
    date: "2024-10-03",
    page: 1,
    pageCount: 3,
    evidenceClass: "eco",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "Released configuration HELIO-200-REVC includes ECO-1042 (comparator v1.4), SAR DAC v2.1, LVDS TX v3.0, firmware NVM 1.8. Tapeout TO-24-03.",
  },
  "ev-eco-160": {
    id: "ev-eco-160",
    title: "Helios-160 Rev B release notes",
    sourceSystem: "PDM · releases",
    location: "RN-160-B.md",
    date: "2024-12-01",
    page: 1,
    pageCount: 2,
    evidenceClass: "eco",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "Helios-160 Rev B picks up comparator v1.4 per ECO-1042. Shared IP from Helios-200 Rev C.",
  },
  "ev-eco-80": {
    id: "ev-eco-80",
    title: "Helios-80 Rev D revision notes",
    sourceSystem: "Wiki · helio-80",
    location: "RN-80-D.md",
    date: "2024-09-14",
    page: 1,
    pageCount: 1,
    evidenceClass: "informal",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "No comparator change this revision. Helios-80 remains on comparator v0.9. ECO-1042 is not listed.",
  },
  "ev-tapeout": {
    id: "ev-tapeout",
    title: "Tapeout TO-24-03 configuration",
    sourceSystem: "PDM · tapeouts",
    location: "TO-24-03-BOM.xlsx",
    date: "2024-10-03",
    page: 1,
    pageCount: 4,
    evidenceClass: "specified",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "Helios-200 Rev C entered tapeout TO-24-03 with: AFE top v3.2, comparator v1.4, SAR DAC v2.1, reference v1.7, LVDS TX v3.0, test program TP-200-C.1, firmware 1.8.",
  },
  "ev-waiver": {
    id: "ev-waiver",
    title: "WV-019 · INL at −40 °C",
    sourceSystem: "Quality · waivers",
    location: "WV-019.pdf",
    date: "2025-03-02",
    page: 1,
    pageCount: 2,
    evidenceClass: "waiver",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "INL at −40 °C may exceed ±2.0 LSB up to ±2.5 LSB on Helios-200 Rev C. Industrial camera customers do not operate below −20 °C. Datasheet limit unchanged; production test remains ±2.0 LSB at 25 °C and 85 °C only.",
  },
  "ev-review": {
    id: "ev-review",
    title: "Design review DR-200-C",
    sourceSystem: "Reviews · analog",
    location: "DR-200-C.pdf",
    date: "2024-08-28",
    page: 4,
    pageCount: 18,
    evidenceClass: "specified",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "Approved to tape out Rev C with ECO-1042. Reviewers: M. Chen (AFE), P. Raman (comparator), L. Ortiz (DFT). Open item: +125 °C SNR characterization still scheduled post-silicon — not a gate.",
  },
  "ev-owner": {
    id: "ev-owner",
    title: "PLM ownership — comparator IP",
    sourceSystem: "PLM · ownership",
    location: "OWN-CMP-HELIO",
    date: "2024-01-15",
    page: 1,
    pageCount: 1,
    evidenceClass: "specified",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "Comparator IP CMP-HELIO: current owner Priya Raman (effective 2024-01-15). Previous owner Ken Walsh — employment ended 2023-12-01. Raman was reviewer on DR-200-C.",
  },
  "ev-schematic": {
    id: "ev-schematic",
    title: "Authoritative schematic location",
    sourceSystem: "PDM · design files",
    location: "pdm://helio/200/revC/schematic/AFE_TOP_v3.2",
    date: "2024-10-01",
    page: 1,
    pageCount: 1,
    evidenceClass: "specified",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "Current schematic for Helios-200 AFE top is AFE_TOP_v3.2 in PDM, released 2024-10-01, source authority: released. A copy on the shared drive (AFE_TOP_latest.oa, 2023-06) is superseded and must not be used.",
  },
  "ev-stale": {
    id: "ev-stale",
    title: "Design review DR-200-B (superseded)",
    sourceSystem: "Reviews · analog",
    location: "DR-200-B.pdf",
    date: "2023-05-12",
    page: 2,
    pageCount: 14,
    evidenceClass: "informal",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "Rev B review still appears in search results. It states PSRR is ‘margin-positive at hot’. That conclusion is contradicted by CHAR-200-REVB and ISS-441. Treat as stale.",
  },
  "ev-testplan": {
    id: "ev-testplan",
    title: "Helios-200 characterization plan",
    sourceSystem: "Validation · plans",
    location: "CHAR-PLAN-200-C.pdf",
    date: "2024-07-09",
    page: 6,
    pageCount: 12,
    evidenceClass: "specified",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "Required coverage: −40 / 25 / 85 / 125 °C × TT / FF / SS, SNR, SNDR, INL, DNL, PSRR. 125 °C on FF and SS is mandatory for industrial-plus SKUs.",
  },
  "ev-dac": {
    id: "ev-dac",
    title: "SAR DAC version stamp",
    sourceSystem: "Netlist metadata",
    location: "helio200_revC.cdl",
    date: "2024-09-29",
    page: 1,
    pageCount: 1,
    evidenceClass: "specified",
    processingVersion: "pv-14",
    authority: "accepted",
    excerpt:
      "Header: DAC_SAR version 2.1 (was 2.0 in Rev B). Comment: ‘metal stack aligned with ECO-1042 comparator’. Instantiated in AFE_TOP_v3.2.",
  },
};

export const REVISIONS: Revision[] = [
  {
    id: "rev-a",
    name: "Rev A",
    date: "2022-04-18",
    status: "obsolete",
    summary: "First silicon. Established the 14-bit 80 MSPS architecture.",
    tapeout: "TO-22-01",
    contents: [
      { kind: "AFE top", name: "AFE_TOP", version: "v1.0", evidenceId: "ev-tapeout" },
      { kind: "Comparator", name: "CMP-HELIO", version: "v0.8", evidenceId: "ev-owner" },
      { kind: "SAR DAC", name: "DAC_SAR", version: "v1.2", evidenceId: "ev-dac" },
    ],
    owners: [
      { role: "AFE", name: "Maya Chen" },
      { role: "Comparator", name: "Ken Walsh", until: "2023-12-01" },
    ],
  },
  {
    id: "rev-b",
    name: "Rev B",
    date: "2023-06-30",
    status: "engineering",
    summary: "Yield metal ECO. PSRR later failed at 125 °C on characterization.",
    tapeout: "TO-23-02",
    causedBy: {
      issue: "ISS-318",
      title: "Yield fallout on DAC INL",
      evidenceId: "ev-stale",
    },
    contents: [
      { kind: "AFE top", name: "AFE_TOP", version: "v2.4", evidenceId: "ev-tapeout" },
      { kind: "Comparator", name: "CMP-HELIO", version: "v1.1", evidenceId: "ev-si-revb" },
      { kind: "SAR DAC", name: "DAC_SAR", version: "v2.0", evidenceId: "ev-dac" },
    ],
    owners: [
      { role: "AFE", name: "Maya Chen" },
      { role: "Comparator", name: "Ken Walsh", until: "2023-12-01" },
    ],
  },
  {
    id: "rev-c",
    name: "Rev C",
    date: "2024-10-03",
    status: "production",
    summary: "Current production. ECO-1042 recovered hot PSRR. SNR vs spec is contested.",
    tapeout: "TO-24-03",
    causedBy: {
      issue: "ISS-441",
      title: "PSRR fail at 125 °C",
      evidenceId: "ev-issue",
    },
    fixedBy: {
      eco: "ECO-1042",
      title: "Comparator bias / hysteresis trim",
      evidenceId: "ev-eco",
    },
    contents: [
      { kind: "AFE top", name: "AFE_TOP", version: "v3.2", evidenceId: "ev-schematic" },
      { kind: "Comparator", name: "CMP-HELIO", version: "v1.4", evidenceId: "ev-eco-200" },
      { kind: "SAR DAC", name: "DAC_SAR", version: "v2.1", evidenceId: "ev-dac" },
      { kind: "Reference", name: "VREF", version: "v1.7", evidenceId: "ev-tapeout" },
      { kind: "LVDS TX", name: "LVDS_TX", version: "v3.0", evidenceId: "ev-tapeout" },
      { kind: "Firmware", name: "NVM", version: "1.8", evidenceId: "ev-tapeout" },
      { kind: "Test program", name: "TP-200", version: "C.1", evidenceId: "ev-tapeout" },
    ],
    owners: [
      { role: "AFE", name: "Maya Chen" },
      { role: "Comparator", name: "Priya Raman" },
      { role: "DFT", name: "Luis Ortiz" },
    ],
  },
];

export const DIFF_B_C: DiffRow[] = [
  {
    area: "Comparator",
    change: "IP version bump",
    from: "CMP-HELIO v1.1",
    to: "CMP-HELIO v1.4",
    evidenceId: "ev-eco",
  },
  {
    area: "SAR DAC",
    change: "Metal stack aligned with comparator",
    from: "DAC_SAR v2.0",
    to: "DAC_SAR v2.1",
    evidenceId: "ev-dac",
  },
  {
    area: "PSRR spec path",
    change: "Hot PSRR recovered on silicon",
    from: "54.8 dB mean at 125 °C",
    to: "67.1 dB mean at 125 °C",
    evidenceId: "ev-si-psrr",
  },
  {
    area: "AFE top",
    change: "Released schematic",
    from: "AFE_TOP v2.4",
    to: "AFE_TOP v3.2",
    evidenceId: "ev-schematic",
  },
];

export const PARAMS: ParamRow[] = [
  {
    name: "SNR",
    conditions: "25 °C, TT, 80 MSPS, −1 dBFS",
    unit: "dB",
    spec: "≥ 78",
    sim: "79.4",
    silicon: "76.8",
    verdict: "contested",
    note: "Sim and silicon disagree. Both sources are shown — not collapsed to unknown.",
    specEv: "ev-spec",
    simEv: "ev-sim",
    siEv: "ev-si-snr",
  },
  {
    name: "PSRR",
    conditions: "125 °C, 100 kHz",
    unit: "dB",
    spec: "≥ 60",
    sim: "64.2",
    silicon: "67.1",
    verdict: "ok",
    note: "Rev B silicon was 54.8 dB. ECO-1042 recovered the fail.",
    specEv: "ev-spec",
    simEv: "ev-sim",
    siEv: "ev-si-psrr",
  },
  {
    name: "INL",
    conditions: "−40 °C",
    unit: "LSB",
    spec: "± 2.0",
    sim: "1.1",
    silicon: "2.4",
    verdict: "warn",
    note: "Waived by WV-019 for industrial camera use.",
    specEv: "ev-spec",
    simEv: "ev-sim",
    siEv: "ev-waiver",
  },
  {
    name: "DNL",
    conditions: "25 °C, TT",
    unit: "LSB",
    spec: "± 0.9",
    sim: "0.4",
    silicon: "0.6",
    verdict: "ok",
    specEv: "ev-spec",
    simEv: "ev-sim",
    siEv: "ev-si-snr",
  },
  {
    name: "Power",
    conditions: "80 MSPS, 1.8 V",
    unit: "mW",
    spec: "≤ 185",
    sim: "168",
    silicon: "174",
    verdict: "ok",
    specEv: "ev-spec",
    simEv: "ev-sim",
    siEv: "ev-si-psrr",
  },
];

export const ECO_TARGETS: EcoTarget[] = [
  {
    product: "Helios-200",
    revision: "Rev C",
    state: "applied",
    note: "Listed on release manifest RM-200-C.",
    evidenceId: "ev-eco-200",
  },
  {
    product: "Helios-160",
    revision: "Rev B",
    state: "applied",
    note: "Shared comparator v1.4.",
    evidenceId: "ev-eco-160",
  },
  {
    product: "Helios-80",
    revision: "Rev D",
    state: "not_applied",
    note: "Different comparator. ECO not listed.",
    evidenceId: "ev-eco-80",
  },
  {
    product: "Helios-Lite",
    revision: "—",
    state: "unknown",
    note: "ECO-1042 never names this product. Unknown, not assumed.",
    evidenceId: "ev-eco",
  },
];

export const CHAR_CORNERS = ["TT", "FF", "SS"] as const;
export const CHAR_TEMPS = ["−40 °C", "25 °C", "85 °C", "125 °C"] as const;

export const CHAR_GRID: Record<(typeof CHAR_CORNERS)[number], Record<(typeof CHAR_TEMPS)[number], CharCell>> = {
  TT: {
    "−40 °C": { state: "measured", evidenceId: "ev-si-snr" },
    "25 °C": { state: "measured", evidenceId: "ev-si-snr" },
    "85 °C": { state: "measured", evidenceId: "ev-si-psrr" },
    "125 °C": { state: "measured", evidenceId: "ev-si-psrr" },
  },
  FF: {
    "−40 °C": { state: "measured", evidenceId: "ev-si-snr" },
    "25 °C": { state: "measured", evidenceId: "ev-si-snr" },
    "85 °C": { state: "measured", evidenceId: "ev-si-psrr" },
    "125 °C": { state: "missing" },
  },
  SS: {
    "−40 °C": { state: "measured", evidenceId: "ev-waiver" },
    "25 °C": { state: "measured", evidenceId: "ev-si-snr" },
    "85 °C": { state: "missing" },
    "125 °C": { state: "missing" },
  },
};

export const FINDINGS: Finding[] = [
  {
    id: "f-snr",
    kind: "contradiction",
    title: "SNR: simulation and silicon disagree",
    detail: "Spec ≥ 78 dB. Sim 79.4 dB. Silicon 76.8 dB at the same conditions. Compass keeps both sources.",
    evidenceIds: ["ev-spec", "ev-sim", "ev-si-snr"],
  },
  {
    id: "f-stale",
    kind: "stale",
    title: "DR-200-B still says hot PSRR has margin",
    detail: "The Rev B review is superseded by CHAR-200-REVB and ISS-441. It still ranks in search.",
    evidenceIds: ["ev-stale", "ev-si-revb"],
  },
  {
    id: "f-char",
    kind: "gap",
    title: "125 °C not characterized on FF and SS",
    detail: "The characterization plan requires it. Absence is reported as missing, not as a pass.",
    evidenceIds: ["ev-testplan"],
  },
  {
    id: "f-owner",
    kind: "ownership",
    title: "Comparator owner changed after Rev B",
    detail: "Ken Walsh departed Dec 2023. Priya Raman owns CMP-HELIO from Jan 2024.",
    evidenceIds: ["ev-owner"],
  },
];

export const SUGGESTED = [
  "What changed between Rev B and Rev C?",
  "Which versions entered the Rev C tapeout?",
  "What issue caused Rev C, and which ECO fixed it?",
  "Was ECO-1042 applied to every Helios product?",
  "How does silicon compare with simulation and spec?",
  "Which conditions were never characterized?",
  "Who owns the comparator?",
  "What should a new engineer review first?",
];

export const ANSWERS: Answer[] = [
  {
    id: "diff",
    question: "What changed between Rev B and Rev C?",
    tools: ["diff_revisions", "evidence_for"],
    summary:
      "Rev C is the ECO-1042 comparator fix on top of Rev B. The SAR DAC metal stack moved with it. Hot PSRR recovered on silicon; SNR vs the datasheet is a separate, contested finding.",
    blocks: [
      {
        kind: "fact",
        label: "Comparator",
        detail: "CMP-HELIO v1.1 → v1.4 (bias +18%, hysteresis trim)",
        verdict: "ok",
        citations: [{ n: 1, evidenceId: "ev-eco" }],
      },
      {
        kind: "fact",
        label: "SAR DAC",
        detail: "DAC_SAR v2.0 → v2.1, metal-aligned with the comparator",
        verdict: "ok",
        citations: [{ n: 2, evidenceId: "ev-dac" }],
      },
      {
        kind: "fact",
        label: "PSRR at 125 °C",
        detail: "54.8 dB mean (Rev B fail) → 67.1 dB mean (Rev C pass)",
        verdict: "ok",
        citations: [
          { n: 3, evidenceId: "ev-si-revb" },
          { n: 4, evidenceId: "ev-si-psrr" },
        ],
      },
    ],
    cta: { tab: "compare", label: "Open the revision comparison" },
  },
  {
    id: "tapeout",
    question: "Which versions entered the Rev C tapeout?",
    tools: ["revision_history"],
    summary:
      "Tapeout TO-24-03 released Helios-200 Rev C as a complete configuration — design, test program, and firmware — not just a schematic revision.",
    blocks: [
      {
        kind: "fact",
        label: "AFE top",
        detail: "AFE_TOP v3.2  ·  pdm://helio/200/revC/schematic",
        verdict: "ok",
        citations: [{ n: 1, evidenceId: "ev-schematic" }],
      },
      {
        kind: "fact",
        label: "Comparator / DAC / LVDS",
        detail: "CMP-HELIO v1.4 · DAC_SAR v2.1 · LVDS_TX v3.0",
        verdict: "ok",
        citations: [{ n: 2, evidenceId: "ev-tapeout" }],
      },
      {
        kind: "fact",
        label: "Test & firmware",
        detail: "TP-200 C.1 · NVM firmware 1.8",
        verdict: "ok",
        citations: [{ n: 3, evidenceId: "ev-eco-200" }],
      },
    ],
    cta: { tab: "history", label: "See the Rev C tapeout", revisionId: "rev-c" },
  },
  {
    id: "cause",
    question: "What issue caused Rev C, and which ECO fixed it?",
    tools: ["revision_history", "evidence_for"],
    summary:
      "Rev B silicon failed PSRR at 125 °C. That opened ISS-441. ECO-1042 changed comparator bias and hysteresis. Rev C is the tapeout that carries the fix.",
    blocks: [
      {
        kind: "fact",
        label: "Issue",
        detail: "ISS-441 — comparator tail current starves at hot",
        verdict: "danger",
        badge: "Issue",
        citations: [{ n: 1, evidenceId: "ev-issue" }],
      },
      {
        kind: "fact",
        label: "ECO",
        detail: "ECO-1042 — +18% tail current, metal-programmable hysteresis",
        verdict: "ok",
        badge: "Fix",
        citations: [{ n: 2, evidenceId: "ev-eco" }],
      },
      {
        kind: "fact",
        label: "Confirmation",
        detail: "Rev C silicon PSRR 67.1 dB at 125 °C, all units above 60 dB",
        verdict: "ok",
        citations: [{ n: 3, evidenceId: "ev-si-psrr" }],
      },
    ],
    cta: { tab: "history", label: "Walk the timeline", revisionId: "rev-c" },
  },
  {
    id: "eco",
    question: "Was ECO-1042 applied to every Helios product?",
    tools: ["eco_coverage", "evidence_for"],
    summary:
      "No. It landed on Helios-200 and Helios-160. Helios-80 was out of scope (different comparator). Helios-Lite is unknown — the ECO never names it, so Compass does not assume it applies.",
    blocks: [
      {
        kind: "fact",
        label: "Applied",
        detail: "Helios-200 Rev C and Helios-160 Rev B",
        verdict: "ok",
        badge: "Applied",
        citations: [
          { n: 1, evidenceId: "ev-eco-200" },
          { n: 2, evidenceId: "ev-eco-160" },
        ],
      },
      {
        kind: "fact",
        label: "Not applied",
        detail: "Helios-80 Rev D stays on comparator v0.9",
        verdict: "warn",
        badge: "Not applied",
        citations: [{ n: 3, evidenceId: "ev-eco-80" }],
      },
      {
        kind: "fact",
        label: "Unknown",
        detail: "Helios-Lite is not in the ECO applicability statement",
        verdict: "unknown",
        badge: "Unknown",
        citations: [{ n: 4, evidenceId: "ev-eco" }],
      },
    ],
    cta: { tab: "coverage", label: "Open ECO coverage", ecoId: "ECO-1042" },
  },
  {
    id: "params",
    question: "How does silicon compare with simulation and spec?",
    tools: ["compare_parameters"],
    summary:
      "PSRR, DNL, and power meet spec on Rev C silicon. SNR does not: simulation predicted a pass, silicon measured a fail. Compass reports the disagreement with both sources rather than picking a winner.",
    blocks: [
      {
        kind: "callout",
        verdict: "contested",
        label: "SNR is contested",
        detail: "Spec ≥ 78 dB · Sim 79.4 dB · Silicon 76.8 dB (25 °C, TT, 80 MSPS)",
        citations: [
          { n: 1, evidenceId: "ev-spec" },
          { n: 2, evidenceId: "ev-sim" },
          { n: 3, evidenceId: "ev-si-snr" },
        ],
      },
      {
        kind: "fact",
        label: "PSRR at 125 °C",
        detail: "Spec ≥ 60 · Sim 64.2 · Silicon 67.1 dB — pass, post ECO-1042",
        verdict: "ok",
        citations: [{ n: 4, evidenceId: "ev-si-psrr" }],
      },
      {
        kind: "fact",
        label: "INL at −40 °C",
        detail: "Silicon 2.4 LSB vs ±2.0 spec — waived by WV-019",
        verdict: "warn",
        badge: "Waived",
        citations: [{ n: 5, evidenceId: "ev-waiver" }],
      },
    ],
    cta: { tab: "compare", label: "Open the measurement table" },
  },
  {
    id: "gaps",
    question: "Which conditions were never characterized?",
    tools: ["coverage_gaps"],
    summary:
      "The characterization plan requires 125 °C on FF and SS. Those cells have no accepted observation. Compass reports them as missing — not as a pass, and not as unknown (the expectation exists).",
    blocks: [
      {
        kind: "fact",
        label: "Missing",
        detail: "FF × 125 °C, SS × 85 °C, SS × 125 °C",
        verdict: "warn",
        badge: "Missing",
        citations: [{ n: 1, evidenceId: "ev-testplan" }],
      },
      {
        kind: "fact",
        label: "Measured",
        detail: "TT across the full temperature range, including 125 °C PSRR",
        verdict: "ok",
        citations: [{ n: 2, evidenceId: "ev-si-psrr" }],
      },
    ],
    cta: { tab: "coverage", label: "See the characterization grid" },
  },
  {
    id: "owner",
    question: "Who owns the comparator?",
    tools: ["owners_of"],
    summary:
      "Priya Raman owns CMP-HELIO today. Ken Walsh designed Rev A and Rev B and left the company in December 2023. Current vs historical responsibility is kept distinct.",
    blocks: [
      {
        kind: "fact",
        label: "Current",
        detail: "Priya Raman · effective 2024-01-15",
        verdict: "ok",
        badge: "Current",
        citations: [{ n: 1, evidenceId: "ev-owner" }],
      },
      {
        kind: "fact",
        label: "Historical",
        detail: "Ken Walsh · ended 2023-12-01 (employment ended)",
        verdict: "warn",
        badge: "Departed",
        citations: [{ n: 2, evidenceId: "ev-owner" }],
      },
      {
        kind: "fact",
        label: "Review",
        detail: "Raman signed DR-200-C as comparator reviewer",
        verdict: "ok",
        citations: [{ n: 3, evidenceId: "ev-review" }],
      },
    ],
    cta: { tab: "history", label: "See owners on Rev C", revisionId: "rev-c" },
  },
  {
    id: "onboard",
    question: "What should a new engineer review first?",
    tools: ["revision_history", "search_documents", "owners_of"],
    summary:
      "Start with the current released configuration, then the issue that forced Rev C, then the contested SNR. Skip DR-200-B — it is stale.",
    blocks: [
      {
        kind: "fact",
        label: "1. Current schematic",
        detail: "AFE_TOP v3.2 in PDM — ignore the shared-drive copy",
        verdict: "ok",
        citations: [{ n: 1, evidenceId: "ev-schematic" }],
      },
      {
        kind: "fact",
        label: "2. Why Rev C exists",
        detail: "ISS-441 and ECO-1042 closure memo",
        verdict: "ok",
        citations: [
          { n: 2, evidenceId: "ev-issue" },
          { n: 3, evidenceId: "ev-eco" },
        ],
      },
      {
        kind: "fact",
        label: "3. Open risk",
        detail: "SNR silicon vs spec, plus missing 125 °C on FF/SS",
        verdict: "contested",
        citations: [
          { n: 4, evidenceId: "ev-si-snr" },
          { n: 5, evidenceId: "ev-testplan" },
        ],
      },
      {
        kind: "fact",
        label: "Do not start here",
        detail: "DR-200-B (May 2023) — superseded, contradicts later silicon",
        verdict: "danger",
        badge: "Stale",
        citations: [{ n: 6, evidenceId: "ev-stale" }],
      },
    ],
    cta: { tab: "history", label: "Open the family history", revisionId: "rev-c" },
  },
];

export const FALLBACK: Answer = {
  id: "fallback",
  question: "",
  tools: ["search_documents"],
  summary:
    "This is a UI demo with prepared Helios answers — there is no live corpus behind it. Try one of the suggested questions to see how Compass cites evidence, reports unknowns, and keeps disagreements visible.",
  blocks: [
    {
      kind: "text",
      text: "A production system would call typed tools (revision_history, eco_coverage, compare_parameters, …) and only ground claims in what they return.",
    },
  ],
};

export function matchAnswer(question: string): Answer {
  const q = question.toLowerCase();
  const rules: [RegExp, string][] = [
    [/chang(ed|e).*rev|diff.*rev|between rev/, "diff"],
    [/tapeout|entered|which versions|bill of materials|configuration/, "tapeout"],
    [/issue|caused|eco.?1042 fixed|which eco/, "cause"],
    [/applied|every helio|coverage|everywhere/, "eco"],
    [/silicon|simulat|spec|snr|compare/, "params"],
    [/never character|missing|conditions|coverage gap|125/, "gaps"],
    [/who owns|owner|priya|walsh/, "owner"],
    [/new engineer|review first|onboard|start|read first/, "onboard"],
    [/authoritative|where.*schematic|current version/, "onboard"],
    [/stale|contradict|disagree|unsupported/, "params"],
  ];
  for (const [re, id] of rules) {
    if (re.test(q)) {
      const found = ANSWERS.find((a) => a.id === id);
      if (found) return { ...found, question };
    }
  }
  return { ...FALLBACK, question };
}

export function getEvidence(id: string): Evidence | undefined {
  return EVIDENCE[id];
}
