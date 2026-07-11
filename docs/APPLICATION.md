# Modulas.AI — Business & Feature Documentation

**Product name:** Modulas.AI  
**Tagline:** AI implementation blueprints  
**Version:** Static web catalog (HTML + CSS + JavaScript)  
**Last updated:** July 2026

---

## 1. Executive summary

**Modulas.AI** is a free, browser-based catalog of real-world AI use cases. Each entry is a full **implementation blueprint** — not a one-line idea, but a structured guide covering business value, architecture, models, agents, algorithms, metrics, challenges, and tech stack.

The product helps teams **discover**, **compare**, **plan**, and **learn** how to build production AI systems across industries without needing a backend server, login, or install step. It runs entirely in the browser and can be hosted on GitHub Pages or opened locally from `index.html`.

### At a glance

| Metric | Count |
|--------|------:|
| Industry domains | 20 |
| Use case blueprints | 78 |
| Learning paths | 8 |
| Glossary terms | 20 |
| 2026 hot-topic use cases | 18 |

---

## 2. Business problem & value proposition

### The problem

Organizations exploring AI face recurring friction:

- **Fragmented knowledge** — Use cases are scattered across blogs, vendor decks, and internal pilots with no consistent structure.
- **Implementation gap** — Teams know *what* AI can do but struggle with *how* to architect, evaluate, and ship it.
- **Decision paralysis** — Product, engineering, and business stakeholders speak different languages when comparing options.
- **No single reference** — Consultants, students, and builders lack a portable, searchable catalog they can use offline or on static hosting.

### What Modulas.AI delivers

| Stakeholder | Value |
|-------------|-------|
| **Product & strategy** | Browse domain-specific opportunities with business value, difficulty, and real-world deployment examples. |
| **Engineering & ML** | Get architecture pipelines, model/LLM/agent recommendations, algorithms with benefits, parameters, and stack guidance. |
| **Compliance & risk** | See challenges, human-in-the-loop patterns, and regulated-domain considerations per use case. |
| **Learning & upskilling** | Follow curated learning paths from beginner-friendly to advanced within a domain. |
| **Sales & pre-sales** | Export blueprints as JSON or Markdown for proposals, workshops, or RFP responses. |

### Business model (current)

Modulas.AI is a **static, open catalog** — no subscription, accounts, or analytics backend. Value is delivered through **content depth** and **discoverability**. It can be used as:

- An internal enablement tool (self-hosted or GitHub Pages)
- A portfolio / reference product
- A starting point for workshops, hackathons, or AI roadmapping sessions

---

## 3. Target audience

1. **AI / ML engineers** evaluating what to build next  
2. **Product managers** mapping AI features to industries  
3. **Solution architects** comparing patterns and complexity  
4. **Students & self-learners** studying applied AI by domain  
5. **Consultants & agencies** needing structured talking points and exportable briefs  
6. **Enterprise innovation teams** doing horizon scanning (including 2026 trends)

---

## 4. Industry coverage (20 domains)

Each domain has a card on the home page with icon, description, and use case count. Users can filter the full catalog by domain.

| Domain | Focus areas |
|--------|-------------|
| Healthcare | Clinical documentation, imaging, triage, drug safety |
| Finance & Banking | Fraud, credit risk, document extraction, advisory |
| Retail & E-commerce | Recommendations, forecasting, visual search, reviews |
| Legal | Contract analysis, research, compliance, governance |
| Education | Tutoring, assessment, content generation, integrity |
| Manufacturing & Supply Chain | Quality inspection, maintenance, robotics |
| Marketing & Advertising | Content, targeting, campaign optimization |
| HR & Recruitment | Screening, workforce analytics, planning |
| Agriculture | Crop health, yield prediction, precision farming |
| Logistics & Transportation | Routing, ETA, supply chain control |
| Customer Service | Routing, sentiment, agent assist, chatbots |
| Cybersecurity | Phishing, SOC assist, anomaly detection, identity |
| Gaming & Entertainment | NPCs, player experience, generative content |
| Media & Content | Production, personalization, short-form video |
| Government & Public Sector | Policy simulation, public services |
| Real Estate | Valuation, search, market analytics |
| Energy | Grid flexibility, forecasting, virtual power plants |
| Insurance | Claims, fraud, underwriting assist |
| Software Development | Code assist, review, testing, autonomous agents |
| Scientific Research | Literature, protein design, computational biology |

---

## 5. Use case blueprint content

Every use case is a structured record. Opening a blueprint shows **12 tabbed sections**:

### 5.1 Overview
- Summary, difficulty (Beginner / Intermediate / Advanced), build complexity (Low / Medium / High)
- Architecture type and tags
- **Business value** callout — why the investment matters

### 5.2 Problem → Solution
- **Problem** — operational pain in plain language  
- **Why AI fits** — why ML/LLM/agents are appropriate  
- **Solution** — recommended approach and description  

### 5.3 Architecture
- Architecture type (e.g. RAG pipeline, vision classification, agentic workflow)
- Visual **pipeline** with steps: input → process → decision → output
- **Copy architecture** button for pasting into docs or tickets

### 5.4 Input / Output
- Input type, format, and notes (consent, privacy, modality)
- Output type, format, and notes (review requirements, schemas)

### 5.5 Models, LLMs & frameworks
- **Primary model category** and tiered options
- **Recommended LLMs** — named families (GPT-4.1/o-series, Claude, Gemini, Llama, Mistral, DeepSeek-R1, vision/speech specialists) with role and fit notes
- **AI agent patterns** — LangGraph, CrewAI, OpenAI Agents, AutoGen, LlamaIndex, Semantic Kernel
- **Frameworks & platforms** — LangChain, LlamaIndex, FastAPI, pgvector, Hugging Face, vLLM, etc.

### 5.6 Agents
- Whether an **agentic system** is required
- Pattern (e.g. ReAct, supervisor with specialists)
- Tools/APIs and implementation notes

### 5.7 Parameters
- Temperature, schema validation, retrieval settings, access controls, and other configuration guidance

### 5.8 Algorithms
- List of relevant algorithms
- **Algorithm details** — each with a concrete **benefit** explanation for that use case
- Optimization techniques (caching, routing, batching, etc.)

### 5.9 Metrics
- Performance metrics (accuracy, latency, cost, safety rates)
- **Evaluation loop** — how to validate before and after production

### 5.10 Challenges
- Data, bias, security, drift, vendor lock-in, and domain-specific risks

### 5.11 Tech stack
- Suggested languages, APIs, databases, observability, and policy tooling

### 5.12 Deployments (real-world)
- **Real-world deployments (2024–2026)** — named companies, products, and periods where applicable
- Related use cases for cross-navigation

---

## 6. 2026 hot-topic use cases (18)

These entries reflect production trends and upcoming priorities:

| ID | Title | Domain |
|----|-------|--------|
| healthcare-ambient-clinical-scribe | Ambient Clinical Scribe | Healthcare |
| finance-agentic-investment-research | Agentic Investment Research | Finance |
| retail-ai-shopping-concierge | AI Shopping Concierge | Retail |
| legal-eu-ai-act-compliance | EU AI Act Compliance Copilot | Legal |
| education-multimodal-ai-tutor | Multimodal AI Tutor | Education |
| manufacturing-physical-ai-robotics | Physical AI Robotics Coordinator | Manufacturing |
| marketing-agentic-growth-engine | Agentic Growth Engine | Marketing |
| hr-ai-workforce-planning | AI Workforce Planning | HR |
| agriculture-drone-vision-llm | Drone Vision Agriculture Advisor | Agriculture |
| logistics-agentic-supply-control-tower | Agentic Supply Control Tower | Logistics |
| customer-service-realtime-voice-agent | Real-time Voice Service Agent | Customer Service |
| cybersecurity-deepfake-identity-defense | Deepfake Identity Defense | Cybersecurity |
| gaming-generative-open-world-npc | Generative Open-World NPCs | Gaming |
| media-ai-short-form-video-factory | AI Short-Form Video Factory | Media |
| government-digital-twin-policy-sim | Policy Digital Twin Simulator | Government |
| energy-virtual-power-plant-ai | Virtual Power Plant AI | Energy |
| software-autonomous-swe-agent | Autonomous Software Engineering Agent | Software Dev |
| science-ai-protein-design-copilot | Protein Design Copilot | Scientific Research |

---

## 7. Product features

### 7.1 Home page
- Hero with product positioning and quick stats (use cases, domains, agentic count)
- **Browse by domain** grid
- **Recently viewed** strip (from local history)
- CTAs: Explore catalog, Surprise me, Learning paths

### 7.2 Global search
- Live fuzzy search in the header across title, summary, domain, subdomain, and tags
- Keyboard shortcut: **`/`** focuses search
- Suggestion dropdown with keyboard navigation (arrows, Enter, Escape)
- Up to 8 ranked suggestions

### 7.3 Explore & filters
Route: `#/explore`

| Filter | Options |
|--------|---------|
| Domain | All 20 domains |
| Difficulty | Beginner, Intermediate, Advanced |
| Input type | Derived from catalog (text, image, audio, etc.) |
| Output type | Derived from catalog |
| AI agent | Yes / No / Any |
| Keyword | Free text |
| Popular tags | Chip-based tag filter |

**Sort:** Alphabetical, difficulty, build complexity, most viewed (local view counts)

Filters persist in the URL query string for shareable links.

### 7.4 Use case detail
Route: `#/usecase/<id>`

- Full blueprint with tabbed navigation
- **Bookmark** (save) and **Compare** actions
- **Export:** JSON, Markdown, Print/PDF
- View count tracked locally
- Breadcrumb navigation (Home → Domain → Use case)

### 7.5 Saved / bookmarks
Route: `#/saved`

- Personal list stored in **browser localStorage**
- Badge count in header
- Persists across sessions on the same device/browser

### 7.6 Compare
Route: `#/compare`

- Side-by-side table for **up to 3** use cases
- Compares: title, domain, difficulty, complexity, architecture, model category, agent requirement, I/O, key metrics
- Add/remove from cards or detail pages
- Clear all action

### 7.7 Recently viewed
Route: `#/recent`

- Last **12** opened use cases (localStorage)
- Shown on home and dedicated page

### 7.8 Learning paths
Route: `#/paths`

Curated sequences within a domain (beginner → advanced):

| Path | Domain |
|------|--------|
| Healthcare AI Foundations | Healthcare |
| Finance Risk & Intelligence Path | Finance |
| Retail Personalization Path | Retail |
| Legal Ops Learning Path | Legal |
| EdTech Builder Path | Education |
| Security AI Path | Cybersecurity |
| Developer AI Path | Software Development |
| Support AI Path | Customer Service |

Each step links directly to a use case blueprint.

### 7.9 AI glossary
- Slide-out drawer from header (book icon)
- 20 terms: RAG, embeddings, fine-tuning, LoRA, agents, ReAct, quantization, temperature, top-p, hallucination, chunking, vector DB, HITL, multimodal, prompt engineering, distillation, and more
- Plain-language definitions for non-specialists

### 7.10 Surprise me
- Random use case picker for exploration and workshops
- Available from header and home hero

### 7.11 Theme (light / dark)
- **Default: light mode**
- User can switch to dark mode; preference saved in localStorage (`modulasai.theme`)
- No flash of wrong theme on load (inline script in `index.html`)

### 7.12 Responsive navigation

| Screen | Header behavior |
|--------|-----------------|
| **Laptop & desktop (≥1024px)** | All actions visible on the right: Explore, Paths, Shuffle, Glossary, Theme, Saved, Compare |
| **Tablet & mobile (<1024px)** | Compact **⋮ menu** with grouped items: Navigate, Tools, Your list |

### 7.13 Accessibility & UX
- Skip-to-content link
- ARIA labels on search, menu, glossary drawer, tabs
- Focus-visible styles
- Safe-area padding for notched mobile devices
- Skeleton loading states
- Toast notifications for actions (bookmark, compare, theme)
- Empty states with guidance when lists are empty

### 7.14 Export & sharing
- **JSON** — full use case object for tooling or CMS import
- **Markdown** — readable brief including LLMs, agents, frameworks, algorithm benefits, deployments
- **Print / PDF** — browser print with all tabs expanded
- **URL routing** — hash-based routes work on static hosting (`#/usecase/...`, `#/explore?domain=healthcare`)

---

## 8. User journeys

### Journey A — “I need ideas for healthcare AI”
1. Land on home → click **Healthcare** domain card  
2. Explore filtered list → open **Ambient Clinical Scribe**  
3. Read Models & Algorithms tabs → export Markdown for a stakeholder deck  

### Journey B — “Compare build options”
1. Bookmark 2–3 candidates from Explore  
2. Add to **Compare** from cards  
3. Open Compare page → review architecture and agent requirements side-by-side  

### Journey C — “Learn systematically”
1. Open **Learning paths** → pick **Finance Risk & Intelligence Path**  
2. Follow steps in order from document extraction to fraud detection  
3. Use glossary for unfamiliar terms (RAG, HITL)  

### Journey D — “Workshop icebreaker”
1. Click **Surprise me**  
2. Discuss business value and challenges as a group  
3. Copy architecture to whiteboard tool  

---

## 9. Technical architecture

### 9.1 Stack
- **Frontend only:** HTML5, CSS3, vanilla JavaScript (no framework, no build step)
- **Icons:** Lucide (CDN)
- **Fonts:** DM Sans, Space Grotesk (Google Fonts)
- **Data:** Single bundled object `window.AppData` in `js/data.js` (~200KB JSON)

### 9.2 File structure

```
index.html              # Shell, header, search, routes mount point
css/styles.css          # Design system, responsive layout, themes
js/data.js              # All catalog data (domains, index, usecases, paths, glossary)
js/config.js            # App name, tagline, storage prefix
js/dataLoader.js        # Reads AppData (no fetch — works on file:// and GitHub Pages)
js/state.js             # localStorage: theme, bookmarks, recent, views, compare
js/search.js            # Fuzzy search, filter, sort
js/render.js            # All view templates and export (Markdown)
js/app.js               # Hash router, events, orchestration
scripts/enrich_data.py  # Optional dev script to enrich/regenerate data.js
docs/APPLICATION.md     # This document
```

### 9.3 Routing (hash-based)

| Route | View |
|-------|------|
| `#/` | Home |
| `#/explore` | Filterable catalog |
| `#/explore?domain=finance&difficulty=Advanced` | Filtered explore |
| `#/usecase/<id>` | Blueprint detail |
| `#/saved` | Bookmarks |
| `#/recent` | Recently viewed |
| `#/compare` | Comparison table |
| `#/paths` | Learning paths |

### 9.4 Client-side persistence (localStorage)

| Key | Purpose |
|-----|---------|
| `modulasai.theme` | `light` or `dark` |
| `modulasai.bookmarks` | Array of use case IDs |
| `modulasai.recent` | Last 12 viewed IDs |
| `modulasai.views` | View count map per ID |
| `modulasai.compare` | Up to 3 IDs for comparison |

No data is sent to a server. Clearing browser storage resets personalization.

### 9.5 Deployment
- **GitHub Pages** — push repo, enable Pages on `main` / root; no server required  
- **Local** — open `index.html` directly in a browser  
- **Intranet** — copy folder to any static file host  

---

## 10. Data model (summary)

### Index entry (lightweight, for lists & search)
`id`, `title`, `domain`, `domainId`, `subdomain`, `tags`, `difficulty`, `summary`, `inputType`, `outputType`, `agentRequired`, `buildComplexity`, `file`

### Full use case record (blueprint detail)
All index fields plus: `businessValue`, `problem`, `whyAiFit`, `solution`, `architecture`, `input`, `output`, `modelRecommendation` (with `llms`, `agents`, `frameworks`), `agentDetails`, `modelParameters`, `algorithms`, `algorithmDetails`, `optimizationTechniques`, `performanceMetrics`, `evaluationLoop`, `challenges`, `techStack`, `examples`, `realWorldDeployments`, `relatedUseCases`

### Domain record
`id`, `name`, `description`, `icon`, `color`, `file`

### Learning path
`id`, `title`, `domain`, `description`, `steps[]` (use case IDs)

### Glossary term
`id`, `term`, `definition`

---

## 11. Content maintenance

To add or edit use cases:
1. Edit `js/data.js` under `usecases` and `index`
2. Optionally run `python scripts/enrich_data.py` to auto-fill LLM/agent/framework and algorithm benefit fields
3. Push to GitHub — no build step

---

## 12. Limitations & non-goals

| Area | Current behavior |
|------|------------------|
| Accounts | None — no login or cloud sync |
| Collaboration | No shared bookmarks or comments |
| Live data | Catalog is static until `data.js` is updated |
| AI runtime | App does not run models; it documents how to build them |
| Analytics | View counts are per-browser only |
| i18n | English only |

---

## 13. Success metrics (suggested if productized)

If you extend Modulas.AI into a managed offering, useful KPIs would include:

- Unique visitors and return rate  
- Most viewed / bookmarked / compared use cases  
- Export and learning-path completion signals  
- Domain filter popularity (industry demand signals)  
- Workshop NPS when used as facilitation tool  

---

## 14. Summary

**Modulas.AI** is an **AI implementation intelligence catalog**: 78 cross-industry blueprints with models, agents, algorithms, and real-world context; wrapped in search, filters, comparison, learning paths, glossary, and export tools — all in a **zero-backend**, **mobile-friendly**, **GitHub Pages–ready** static application.

For deployment steps, see [README.md](../README.md).  
For data enrichment, see [scripts/enrich_data.py](../scripts/enrich_data.py).
