# CraftIP Compass — UI demo

A **front-end only** walkthrough of IP Compass for mixed audiences (electrical
engineers and other stakeholders). There is no backend, no search index, and no
live corpus. Prepared Helios-family answers illustrate the proof-of-concept
questions: revision diffs, tapeout contents, ECO coverage, spec/sim/silicon
comparison, characterization gaps, ownership, and evidence citations.

## Run

```bash
npm install
npm run dev
```

Open locally: [http://localhost:5180](http://localhost:5180).

Live: [https://compass-demo1-cgqbq.ondigitalocean.app](https://compass-demo1-cgqbq.ondigitalocean.app)
(custom domain `demo1.analogcraft.ai` once Cloudflare CNAME is in place)

## Four tabs

| Tab | What it shows |
|---|---|
| **Ask** | Natural-language questions. Answers cite a document and page. Unknown and contested results stay visible. |
| **History** | Helios-200 Rev A → B → C, tapeout bill of materials, issue → ECO causal chain, owners. |
| **Compare** | What changed B→C, then spec / simulation / silicon with clickable numbers. |
| **Coverage** | ECO-1042 four-state matrix, characterization heatmap, stale and contradictory findings. |

Click any citation, table number, or “Source” link to open the evidence drawer
(synthetic page + excerpt).

## Demo path (~5 minutes)

1. On **Ask**, click *What changed between Rev B and Rev C?* — then open a citation.
2. Ask *Was ECO-1042 applied to every Helios product?* — point at **Unknown** for Helios-Lite.
3. Ask *How does silicon compare with simulation and spec?* — SNR is contested, not hidden.
4. Jump to **Coverage** for the ECO matrix and the missing 125 °C cells.
5. Open **History** → Rev C for what actually entered tapeout TO-24-03.

Helios is fictional. The interaction is fake; the use cases are the ones in the
IP Compass POC architecture.
