/**
 * render.js — DOM rendering helpers for all views.
 */
window.Render = (function () {
  const { isBookmarked, getCompare, getViewCount } = window.AppState;
  const appName = () => window.AppConfig?.name || "Modulas.AI";

const PIPELINE_COLORS = {
  input: "var(--pipeline-input)",
  process: "var(--pipeline-process)",
  decision: "var(--pipeline-decision)",
  output: "var(--pipeline-output)",
};

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function icon(name, size = 18) {
  return `<i data-lucide="${escapeHtml(name)}" style="width:${size}px;height:${size}px" aria-hidden="true"></i>`;
}

function refreshIcons() {
  if (window.lucide?.createIcons) window.lucide.createIcons();
}

function skeleton(count = 8) {
  return `<div class="skeleton-grid" aria-busy="true" aria-label="Loading">${Array.from({ length: count }, () => '<div class="skeleton"></div>').join("")}</div>`;
}

function emptyState(title, message, ctaHtml = "") {
  return `
    <div class="empty-state">
      ${icon("search-x", 36)}
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(message)}</p>
      ${ctaHtml}
    </div>`;
}

function difficultyClass(d) {
  return String(d || "").toLowerCase();
}

function tagsHtml(tags = [], limit = 4) {
  return `<div class="tag-row">${tags
    .slice(0, limit)
    .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
    .join("")}</div>`;
}

function usecaseCard(entry, { showActions = true } = {}) {
  const bookmarked = isBookmarked(entry.id);
  const inCompare = getCompare().includes(entry.id);
  const views = getViewCount(entry.id);
  return `
    <article class="usecase-card-wrap">
      <a class="usecase-card" href="#/usecase/${escapeHtml(entry.id)}">
        <div class="tag-row">
          <span class="tag domain">${escapeHtml(entry.domain)}</span>
          <span class="difficulty ${difficultyClass(entry.difficulty)}">${escapeHtml(entry.difficulty)}</span>
          ${entry.agentRequired ? `<span class="tag">Agentic</span>` : ""}
          ${views ? `<span class="tag">${views} views</span>` : ""}
        </div>
        <h3>${escapeHtml(entry.title)}</h3>
        <p>${escapeHtml(entry.summary)}</p>
        ${tagsHtml(entry.tags)}
      </a>
      ${
        showActions
          ? `<div class="card-actions" style="padding:0 1.05rem 1rem">
        <button type="button" class="btn btn-ghost btn-sm" data-bookmark="${escapeHtml(entry.id)}" aria-pressed="${bookmarked}" title="Bookmark">
          ${icon(bookmarked ? "bookmark-check" : "bookmark", 16)}
        </button>
        <button type="button" class="btn btn-ghost btn-sm" data-compare="${escapeHtml(entry.id)}" aria-pressed="${inCompare}" title="Add to compare">
          ${icon("columns-2", 16)} Compare
        </button>
      </div>`
          : ""
      }
    </article>`;
}

function domainCard(domain, count) {
  return `
    <a class="domain-card" href="#/explore?domain=${escapeHtml(domain.id)}" style="--domain-color:${escapeHtml(domain.color)}">
      <div class="domain-icon">${icon(domain.icon, 22)}</div>
      <h3>${escapeHtml(domain.name)}</h3>
      <p>${escapeHtml(domain.description)}</p>
      <div class="domain-meta">${count} use case${count === 1 ? "" : "s"}</div>
    </a>`;
}

function homeView({ domains, index, recentEntries }) {
  const counts = Object.fromEntries(
    domains.map((d) => [d.id, index.filter((u) => u.domainId === d.id || u.file === d.file).length])
  );
  return `
    <section class="hero">
      <div class="hero-card">
        <div class="hero-kicker">${icon("sparkles", 16)} Implementation-ready AI catalog</div>
        <h1>${escapeHtml(appName())}</h1>
        <p class="lede">Explore real-world AI use cases across industries. Every blueprint loads instantly from bundled data—architecture, models, agents, metrics, and stack guidance.</p>
        <div class="hero-cta">
          <a class="btn btn-primary" href="#/explore">${icon("compass", 18)} Explore catalog</a>
          <button type="button" class="btn btn-ghost" id="hero-surprise">${icon("shuffle", 18)} Surprise me</button>
          <a class="btn btn-ghost" href="#/paths">${icon("route", 18)} Learning paths</a>
        </div>
        <div class="hero-stats">
          <div class="stat-card"><strong>${index.length}</strong><span>Use cases</span></div>
          <div class="stat-card"><strong>${domains.length}</strong><span>Domains</span></div>
          <div class="stat-card"><strong>${index.filter((u) => u.agentRequired).length}</strong><span>Agentic</span></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>Browse by domain</h2>
          <p>Pick an industry to filter the catalog, or jump straight into search.</p>
        </div>
        <a class="btn btn-ghost btn-sm" href="#/explore">View all</a>
      </div>
      <div class="domain-grid">
        ${domains.map((d) => domainCard(d, counts[d.id] || 0)).join("")}
      </div>
    </section>

    ${
      recentEntries.length
        ? `<section class="section">
        <div class="section-head">
          <div>
            <h2>Recently viewed</h2>
            <p>Pick up where you left off.</p>
          </div>
          <a class="btn btn-ghost btn-sm" href="#/recent">See all</a>
        </div>
        <div class="usecase-grid">${recentEntries.map((e) => usecaseCard(e)).join("")}</div>
      </section>`
        : ""
    }
  `;
}

function pipelineHtml(pipeline = []) {
  if (!pipeline.length) return "<p class='prose'>No pipeline steps defined.</p>";
  const parts = [];
  pipeline.forEach((step, i) => {
    const color = PIPELINE_COLORS[step.kind] || PIPELINE_COLORS.process;
    parts.push(`
      <div class="pipeline-node" style="--node-color:${color}">
        <div class="step-label">${escapeHtml(step.kind || "process")}</div>
        <strong>${escapeHtml(step.step)}</strong>
        <p>${escapeHtml(step.detail)}</p>
      </div>`);
    if (i < pipeline.length - 1) {
      parts.push(`<div class="pipeline-arrow" aria-hidden="true">${icon("arrow-right", 18)}</div>`);
    }
  });
  return `<div class="pipeline" role="list">${parts.join("")}</div>`;
}

function listSection(items) {
  if (!items?.length) return "<p class='prose'>None specified.</p>";
  return `<ul class="list-clean">${items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`;
}

function algorithmDetailsHtml(items, fallback) {
  const list = items?.length ? items : (fallback || []).map((name) => ({ name, benefit: "Supports core pipeline quality, accuracy, or efficiency for this use case." }));
  if (!list.length) return "<p class='prose'>None specified.</p>";
  return `<div class="detail-cards">${list
    .map(
      (a) => `
    <article class="detail-card">
      <h4>${escapeHtml(a.name)}</h4>
      <p>${escapeHtml(a.benefit)}</p>
    </article>`
    )
    .join("")}</div>`;
}

function stackCardsHtml(items, labelKey, descKey) {
  if (!items?.length) return "";
  return `<div class="detail-cards">${items
    .map(
      (item) => `
    <article class="detail-card">
      <h4>${escapeHtml(item[labelKey] || item.name || "")}</h4>
      ${item.role ? `<p class="detail-meta-line"><strong>Role:</strong> ${escapeHtml(item.role)}</p>` : ""}
      ${item.pattern ? `<p class="detail-meta-line"><strong>Pattern:</strong> ${escapeHtml(item.pattern)}</p>` : ""}
      ${item.purpose ? `<p class="detail-meta-line"><strong>Purpose:</strong> ${escapeHtml(item.purpose)}</p>` : ""}
      ${item.whenToUse ? `<p class="detail-meta-line"><strong>When to use:</strong> ${escapeHtml(item.whenToUse)}</p>` : ""}
      <p>${escapeHtml(item[descKey] || item.whyFit || item.fit || item.notes || "")}</p>
    </article>`
    )
    .join("")}</div>`;
}

function deploymentsHtml(items, fallback) {
  const list = items?.length ? items : [];
  const extras = !list.length && fallback?.length
    ? fallback.map((name) => ({ name, description: "Known production deployment of this AI pattern.", period: "2024–2026" }))
    : list;
  if (!extras.length) return "<p class='prose'>No deployments listed.</p>";
  return `<div class="detail-cards">${extras
    .map(
      (d) => `
    <article class="detail-card deployment-card">
      <div class="deployment-head">
        <h4>${escapeHtml(d.name)}</h4>
        ${d.period ? `<span class="tag">${escapeHtml(d.period)}</span>` : ""}
      </div>
      <p>${escapeHtml(d.description)}</p>
      ${d.company ? `<p class="detail-meta-line"><strong>Who:</strong> ${escapeHtml(d.company)}</p>` : ""}
    </article>`
    )
    .join("")}</div>`;
}

function detailView(uc, relatedEntries = []) {
  const bookmarked = isBookmarked(uc.id);
  const inCompare = getCompare().includes(uc.id);
  const archText = [
    `Architecture: ${uc.architecture?.type || ""}`,
    ...(uc.architecture?.pipeline || []).map((s, i) => `${i + 1}. ${s.step}: ${s.detail}`),
  ].join("\n");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem → Solution" },
    { id: "architecture", label: "Architecture" },
    { id: "io", label: "Input / Output" },
    { id: "model", label: "Models & LLMs" },
    { id: "agent", label: "Agents" },
    { id: "params", label: "Parameters" },
    { id: "algorithms", label: "Algorithms" },
    { id: "metrics", label: "Metrics" },
    { id: "challenges", label: "Challenges" },
    { id: "stack", label: "Tech Stack" },
    { id: "examples", label: "Deployments" },
  ];

  return `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="#/">Home</a><span>/</span>
      <a href="#/explore?domain=${encodeURIComponent(slugDomain(uc.domain))}">${escapeHtml(uc.domain)}</a><span>/</span>
      <span aria-current="page">${escapeHtml(uc.title)}</span>
    </nav>

    <header class="detail-header">
      <div class="detail-top">
        <div>
          <div class="detail-meta">
            <span class="meta-pill">${escapeHtml(uc.domain)}${uc.subdomain ? " · " + escapeHtml(uc.subdomain) : ""}</span>
            <span class="difficulty ${difficultyClass(uc.difficulty)}">${escapeHtml(uc.difficulty)}</span>
            <span class="meta-pill">Complexity: ${escapeHtml(uc.buildComplexity)}</span>
            ${uc.agentRequired ? `<span class="meta-pill">${icon("bot", 14)} Agentic</span>` : `<span class="meta-pill">Single-shot / pipeline</span>`}
          </div>
          <h1>${escapeHtml(uc.title)}</h1>
          <p class="detail-summary">${escapeHtml(uc.summary)}</p>
          ${tagsHtml(uc.tags, 8)}
        </div>
        <div class="detail-actions">
          <button type="button" class="btn btn-ghost" data-bookmark="${escapeHtml(uc.id)}" aria-pressed="${bookmarked}">
            ${icon(bookmarked ? "bookmark-check" : "bookmark", 16)} ${bookmarked ? "Saved" : "Save"}
          </button>
          <button type="button" class="btn btn-ghost" data-compare="${escapeHtml(uc.id)}" aria-pressed="${inCompare}">
            ${icon("columns-2", 16)} Compare
          </button>
          <div class="btn btn-ghost" style="padding:0; border:0; background:transparent; display:flex; gap:0.35rem">
            <button type="button" class="btn btn-ghost btn-sm" data-export="json" data-id="${escapeHtml(uc.id)}">JSON</button>
            <button type="button" class="btn btn-ghost btn-sm" data-export="md" data-id="${escapeHtml(uc.id)}">Markdown</button>
            <button type="button" class="btn btn-ghost btn-sm" data-export="print">Print / PDF</button>
          </div>
        </div>
      </div>
      <div class="value-callout">
        <strong>Business value</strong>
        <span>${escapeHtml(uc.businessValue)}</span>
      </div>
    </header>

    <div class="tabs-scroll">
    <div class="tabs" role="tablist" aria-label="Blueprint sections">
      ${tabs
        .map(
          (t, i) =>
            `<button type="button" class="tab" role="tab" id="tab-${t.id}" aria-controls="panel-${t.id}" aria-selected="${i === 0}" data-tab="${t.id}">${escapeHtml(t.label)}</button>`
        )
        .join("")}
    </div>
    </div>

    <section class="tab-panel prose" role="tabpanel" id="panel-overview" data-panel="overview">
      <h3>Overview</h3>
      <p>${escapeHtml(uc.summary)}</p>
      <div class="two-col">
        <div class="io-card"><h4>Difficulty</h4><p>${escapeHtml(uc.difficulty)} · Build complexity ${escapeHtml(uc.buildComplexity)}</p></div>
        <div class="io-card"><h4>Architecture type</h4><p>${escapeHtml(uc.architecture?.type || "—")}</p></div>
      </div>
    </section>

    <section class="tab-panel prose" role="tabpanel" id="panel-problem" data-panel="problem" hidden>
      <h3>Problem → Solution</h3>
      <h4>Problem</h4><p>${escapeHtml(uc.problem)}</p>
      <h4>Why AI fits</h4><p>${escapeHtml(uc.whyAiFit)}</p>
      <h4>Solution</h4><p>${escapeHtml(uc.solution)}</p>
    </section>

    <section class="tab-panel" role="tabpanel" id="panel-architecture" data-panel="architecture" hidden>
      <div style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center;justify-content:space-between">
        <h3 style="margin:0">Recommended architecture</h3>
        <button type="button" class="btn btn-ghost btn-sm" data-copy-arch>${icon("copy", 14)} Copy architecture</button>
      </div>
      <div class="arch-type" style="margin:0.85rem 0">${escapeHtml(uc.architecture?.type || "")}</div>
      ${pipelineHtml(uc.architecture?.pipeline)}
      <textarea id="arch-clipboard" class="sr-only" readonly>${escapeHtml(archText)}</textarea>
      <svg width="0" height="0" aria-hidden="true"></svg>
    </section>

    <section class="tab-panel" role="tabpanel" id="panel-io" data-panel="io" hidden>
      <h3>Input &amp; output specification</h3>
      <div class="two-col">
        <div class="io-card">
          <h4>Input</h4>
          <p><strong>Type:</strong> ${escapeHtml(uc.input?.type)}</p>
          <p><strong>Format:</strong> ${escapeHtml(uc.input?.format)}</p>
          <p>${escapeHtml(uc.input?.notes)}</p>
        </div>
        <div class="io-card">
          <h4>Output</h4>
          <p><strong>Type:</strong> ${escapeHtml(uc.output?.type)}</p>
          <p><strong>Format:</strong> ${escapeHtml(uc.output?.format)}</p>
          <p>${escapeHtml(uc.output?.notes)}</p>
        </div>
      </div>
    </section>

    <section class="tab-panel" role="tabpanel" id="panel-model" data-panel="model" hidden>
      <h3>Models, LLMs &amp; frameworks</h3>
      <div class="model-card">
        <p><strong>Primary category:</strong> ${escapeHtml(uc.modelRecommendation?.category)}</p>
        <h4>Model tiers (capability-based)</h4>
        <div class="model-options">
          ${(uc.modelRecommendation?.options || [])
            .map((o, i) => `<div class="model-option"><strong>Tier ${i + 1}:</strong> ${escapeHtml(o)}</div>`)
            .join("")}
        </div>
        <h4>Recommended LLMs (verify latest releases)</h4>
        <p class="prose" style="margin-bottom:0.75rem">Pick by latency, cost, privacy, and reasoning depth. Names change fast — treat these as representative families.</p>
        ${stackCardsHtml(uc.modelRecommendation?.llms || [], "name", "whyFit")}
        <h4>AI agent patterns &amp; orchestration</h4>
        ${stackCardsHtml(uc.modelRecommendation?.agents || [], "name", "whyFit")}
        <h4>Frameworks &amp; platforms (best fit)</h4>
        ${stackCardsHtml(uc.modelRecommendation?.frameworks || [], "name", "fit")}
        <p style="margin-top:0.75rem;color:var(--text-muted)">${escapeHtml(uc.modelRecommendation?.notes)}</p>
      </div>
    </section>

    <section class="tab-panel" role="tabpanel" id="panel-agent" data-panel="agent" hidden>
      <h3>AI agent requirement</h3>
      ${
        uc.agentRequired && uc.agentDetails
          ? `<div class="agent-card">
              <p><strong>Required:</strong> Yes — agentic system</p>
              <p><strong>Pattern:</strong> ${escapeHtml(uc.agentDetails.pattern)}</p>
              <h4>Tools / APIs</h4>
              ${listSection(uc.agentDetails.tools)}
              <p>${escapeHtml(uc.agentDetails.notes)}</p>
            </div>`
          : `<div class="agent-card"><p><strong>Required:</strong> No — single-shot model call or non-agent pipeline is typically sufficient.</p></div>`
      }
    </section>

    <section class="tab-panel" role="tabpanel" id="panel-params" data-panel="params" hidden>
      <h3>Model parameters / configuration</h3>
      ${listSection(uc.modelParameters)}
    </section>

    <section class="tab-panel" role="tabpanel" id="panel-algorithms" data-panel="algorithms" hidden>
      <h3>Algorithms — what helps and why</h3>
      <p class="prose">Each technique below explains the concrete benefit for this specific use case pipeline.</p>
      ${algorithmDetailsHtml(uc.algorithmDetails, uc.algorithms)}
      <h4>Optimization techniques</h4>
      ${listSection(uc.optimizationTechniques)}
    </section>

    <section class="tab-panel" role="tabpanel" id="panel-metrics" data-panel="metrics" hidden>
      <h3>Performance metrics &amp; evaluation</h3>
      ${listSection(uc.performanceMetrics)}
      <h4>Evaluation loop</h4>
      <p class="prose">${escapeHtml(uc.evaluationLoop)}</p>
    </section>

    <section class="tab-panel" role="tabpanel" id="panel-challenges" data-panel="challenges" hidden>
      <h3>Challenges &amp; best practices</h3>
      ${listSection(uc.challenges)}
    </section>

    <section class="tab-panel" role="tabpanel" id="panel-stack" data-panel="stack" hidden>
      <h3>Tech stack / tooling suggestions</h3>
      ${listSection(uc.techStack)}
      <p class="prose" style="margin-top:0.75rem">Described generically so you can map to current vendors and frameworks.</p>
    </section>

    <section class="tab-panel" role="tabpanel" id="panel-examples" data-panel="examples" hidden>
      <h3>Real-world deployments (2024–2026)</h3>
      <p class="prose">Practical production examples and hot-topic applications shaping adoption right now.</p>
      ${deploymentsHtml(uc.realWorldDeployments, uc.examples)}
      <h4>Related patterns in Modulas.AI</h4>
      <div class="related-grid">
        ${
          relatedEntries.length
            ? relatedEntries.map((e) => usecaseCard(e, { showActions: false })).join("")
            : "<p class='prose'>No related use cases linked.</p>"
        }
      </div>
    </section>
  `;
}

function slugDomain(domainName) {
  const map = {
    Healthcare: "healthcare",
    "Finance & Banking": "finance",
    "Retail & E-commerce": "retail",
    Legal: "legal",
    Education: "education",
    "Manufacturing & Supply Chain": "manufacturing",
    "Marketing & Advertising": "marketing",
    "HR & Recruitment": "hr",
    Agriculture: "agriculture",
    "Logistics & Transportation": "logistics",
    "Customer Service": "customer-service",
    Cybersecurity: "cybersecurity",
    "Gaming & Entertainment": "gaming",
    "Media & Content": "media",
    "Government & Public Sector": "government",
    "Real Estate": "real-estate",
    Energy: "energy",
    Insurance: "insurance",
    "Software Development": "software-dev",
    "Scientific Research": "scientific-research",
  };
  return map[domainName] || domainName.toLowerCase().replace(/\s+/g, "-");
}

function exploreView({ domains, results, filters, total, popularTags }) {
  return `
    <div class="section-head">
      <div>
        <h1 class="page-title">Explore use cases</h1>
        <p style="color:var(--text-muted);margin:0">Filter by domain, difficulty, modality, agents, and tags.</p>
      </div>
    </div>
    <div class="explore-layout">
      <details class="filters-collapse" open>
        <summary class="filters-summary">
          ${icon("sliders-horizontal", 18)} Filters &amp; sort
        </summary>
        <aside class="filters-panel" aria-label="Filters">
        <h2 class="filters-title">Filters</h2>
        <div class="filter-group">
          <label for="filter-domain">Domain</label>
          <select id="filter-domain">
            <option value="">All domains</option>
            ${domains
              .map(
                (d) =>
                  `<option value="${escapeHtml(d.id)}" ${filters.domain === d.id ? "selected" : ""}>${escapeHtml(d.name)}</option>`
              )
              .join("")}
          </select>
        </div>
        <div class="filter-group">
          <label for="filter-difficulty">Difficulty</label>
          <select id="filter-difficulty">
            <option value="">Any</option>
            ${["Beginner", "Intermediate", "Advanced"]
              .map((d) => `<option value="${d}" ${filters.difficulty === d ? "selected" : ""}>${d}</option>`)
              .join("")}
          </select>
        </div>
        <div class="filter-group">
          <label for="filter-input">Input type</label>
          <select id="filter-input">
            <option value="">Any</option>
            ${(filters._inputOptions || [])
              .map((v) => `<option value="${escapeHtml(v)}" ${filters.inputType === v ? "selected" : ""}>${escapeHtml(v)}</option>`)
              .join("")}
          </select>
        </div>
        <div class="filter-group">
          <label for="filter-output">Output type</label>
          <select id="filter-output">
            <option value="">Any</option>
            ${(filters._outputOptions || [])
              .map((v) => `<option value="${escapeHtml(v)}" ${filters.outputType === v ? "selected" : ""}>${escapeHtml(v)}</option>`)
              .join("")}
          </select>
        </div>
        <div class="filter-group">
          <label for="filter-agent">AI agent required</label>
          <select id="filter-agent">
            <option value="" ${filters.agent === "" ? "selected" : ""}>Any</option>
            <option value="yes" ${filters.agent === "yes" ? "selected" : ""}>Yes</option>
            <option value="no" ${filters.agent === "no" ? "selected" : ""}>No</option>
          </select>
        </div>
        <div class="filter-group">
          <label for="filter-query">Keyword</label>
          <input id="filter-query" type="search" value="${escapeHtml(filters.query || "")}" placeholder="e.g. RAG, fraud, vision" />
        </div>
        <div class="filter-group">
          <label>Popular tags</label>
          <div class="chip-row">
            ${popularTags
              .slice(0, 12)
              .map(
                (t) =>
                  `<button type="button" class="chip" data-tag="${escapeHtml(t)}" aria-pressed="${filters.tag === t}">${escapeHtml(t)}</button>`
              )
              .join("")}
          </div>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" id="clear-filters" style="width:100%">Clear filters</button>
        </aside>
      </details>

      <div class="explore-results">
        <div class="results-toolbar">
          <div class="muted">${results.length} of ${total} use cases</div>
          <div>
            <label class="sr-only" for="sort-by">Sort</label>
            <select id="sort-by">
              <option value="alpha" ${filters.sort === "alpha" ? "selected" : ""}>Alphabetical</option>
              <option value="difficulty" ${filters.sort === "difficulty" ? "selected" : ""}>Difficulty</option>
              <option value="complexity" ${filters.sort === "complexity" ? "selected" : ""}>Build complexity</option>
              <option value="popular" ${filters.sort === "popular" ? "selected" : ""}>Most viewed</option>
            </select>
          </div>
        </div>
        ${
          results.length
            ? `<div class="usecase-grid">${results.map((e) => usecaseCard(e)).join("")}</div>`
            : emptyState("No matches", "Try clearing filters or searching a broader term.", `<a class="btn btn-primary" href="#/explore" style="margin-top:1rem">Reset explore</a>`)
        }
      </div>
    </div>
  `;
}

function listPage(title, subtitle, entries) {
  return `
    <div class="section-head">
      <div>
        <h1 class="page-title">${escapeHtml(title)}</h1>
        <p style="color:var(--text-muted);margin:0">${escapeHtml(subtitle)}</p>
      </div>
    </div>
    ${
      entries.length
        ? `<div class="usecase-grid">${entries.map((e) => usecaseCard(e)).join("")}</div>`
        : emptyState("Nothing here yet", subtitle, `<a class="btn btn-primary" href="#/explore" style="margin-top:1rem">Explore catalog</a>`)
    }
  `;
}

function pathsView(paths, indexById) {
  return `
    <div class="section-head">
      <div>
        <h1 class="page-title">Learning paths</h1>
        <p style="color:var(--text-muted);margin:0">Suggested beginner → advanced sequences within a domain.</p>
      </div>
    </div>
    ${paths
      .map((p) => {
        const steps = p.steps
          .map((id, i) => {
            const e = indexById.get(id);
            const label = e ? e.title : id;
            const link = e
              ? `<a class="path-step" href="#/usecase/${escapeHtml(id)}"><span>${i + 1}</span> ${escapeHtml(label)}</a>`
              : `<span class="path-step">${i + 1} ${escapeHtml(label)}</span>`;
            const arrow = i < p.steps.length - 1 ? `<span class="path-arrow">${icon("chevron-right", 16)}</span>` : "";
            return link + arrow;
          })
          .join("");
        return `
          <article class="path-card">
            <h2 style="margin:0;font-family:var(--font-display);font-size:1.2rem">${escapeHtml(p.title)}</h2>
            <p style="color:var(--text-muted);margin:0.35rem 0 0">${escapeHtml(p.description)}</p>
            <div class="path-steps">${steps}</div>
          </article>`;
      })
      .join("")}
  `;
}

function compareView(cases) {
  if (!cases.length) {
    return listPage("Compare use cases", "Select 2–3 use cases from cards or detail pages to compare side-by-side.", []);
  }
  const rows = [
    ["Title", (u) => u.title],
    ["Domain", (u) => u.domain],
    ["Difficulty", (u) => u.difficulty],
    ["Build complexity", (u) => u.buildComplexity],
    ["Architecture type", (u) => u.architecture?.type || "—"],
    ["Model category", (u) => u.modelRecommendation?.category || "—"],
    ["Agent required", (u) => (u.agentRequired ? "Yes" : "No")],
    ["Input", (u) => u.input?.type || "—"],
    ["Output", (u) => u.output?.type || "—"],
    ["Key metrics", (u) => (u.performanceMetrics || []).slice(0, 3).join("; ") || "—"],
  ];
  return `
    <div class="section-head">
      <div>
        <h1 class="page-title">Compare use cases</h1>
        <p style="color:var(--text-muted);margin:0">Side-by-side blueprint comparison (max 3).</p>
      </div>
      <button type="button" class="btn btn-ghost" id="clear-compare">Clear all</button>
    </div>
    <div class="compare-picker">
      ${cases
        .map(
          (u) =>
            `<button type="button" class="chip" data-remove-compare="${escapeHtml(u.id)}" aria-label="Remove ${escapeHtml(u.title)}">${escapeHtml(u.title)} ×</button>`
        )
        .join("")}
    </div>
    <div class="compare-table-wrap">
      <table class="compare-table">
        <thead>
          <tr>
            <th scope="col">Attribute</th>
            ${cases.map((u) => `<th scope="col"><a href="#/usecase/${escapeHtml(u.id)}">${escapeHtml(u.title)}</a></th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              ([label, fn]) => `
            <tr>
              <th scope="row">${escapeHtml(label)}</th>
              ${cases.map((u) => `<td>${escapeHtml(fn(u))}</td>`).join("")}
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function glossaryHtml(terms) {
  return terms
    .map(
      (t) => `
    <article class="glossary-term" id="glossary-${escapeHtml(t.id)}">
      <h3>${escapeHtml(t.term)}</h3>
      <p>${escapeHtml(t.definition)}</p>
    </article>`
    )
    .join("");
}

function toMarkdown(uc) {
  const lines = [
    `# ${uc.title}`,
    "",
    `**Domain:** ${uc.domain} · **Difficulty:** ${uc.difficulty} · **Complexity:** ${uc.buildComplexity}`,
    "",
    uc.summary,
    "",
    `## Business value`,
    uc.businessValue,
    "",
    `## Problem`,
    uc.problem,
    "",
    `## Why AI fits`,
    uc.whyAiFit,
    "",
    `## Solution`,
    uc.solution,
    "",
    `## Architecture`,
    uc.architecture?.type || "",
    ...(uc.architecture?.pipeline || []).map((s) => `- **${s.step}:** ${s.detail}`),
    "",
    `## Input`,
    `- Type: ${uc.input?.type}`,
    `- Format: ${uc.input?.format}`,
    `- Notes: ${uc.input?.notes}`,
    "",
    `## Output`,
    `- Type: ${uc.output?.type}`,
    `- Format: ${uc.output?.format}`,
    `- Notes: ${uc.output?.notes}`,
    "",
    `## Model recommendation`,
    uc.modelRecommendation?.category || "",
    ...(uc.modelRecommendation?.options || []).map((o) => `- ${o}`),
    uc.modelRecommendation?.notes || "",
    "",
    `### Recommended LLMs`,
    ...(uc.modelRecommendation?.llms || []).map(
      (l) => `- **${l.name}** (${l.role || "—"}): ${l.whyFit || ""}`
    ),
    "",
    `### AI agents & orchestration`,
    ...(uc.modelRecommendation?.agents || []).map(
      (a) => `- **${a.name}** [${a.pattern || ""}]: ${a.whyFit || ""}${a.whenToUse ? ` When: ${a.whenToUse}` : ""}`
    ),
    "",
    `### Frameworks & platforms`,
    ...(uc.modelRecommendation?.frameworks || []).map(
      (f) => `- **${f.name}** — ${f.purpose || ""}: ${f.fit || ""}`
    ),
    "",
    `## Agent`,
    uc.agentRequired ? `Yes — ${uc.agentDetails?.pattern}` : "Not required",
    "",
    `## Parameters`,
    ...(uc.modelParameters || []).map((x) => `- ${x}`),
    "",
    `## Algorithms (what helps and why)`,
    ...(uc.algorithmDetails?.length
      ? uc.algorithmDetails.map((a) => `- **${a.name}:** ${a.benefit}`)
      : (uc.algorithms || []).map((x) => `- ${x}`)),
    "",
    `## Optimization`,
    ...(uc.optimizationTechniques || []).map((x) => `- ${x}`),
    "",
    `## Metrics`,
    ...(uc.performanceMetrics || []).map((x) => `- ${x}`),
    "",
    `## Evaluation loop`,
    uc.evaluationLoop || "",
    "",
    `## Challenges`,
    ...(uc.challenges || []).map((x) => `- ${x}`),
    "",
    `## Tech stack`,
    ...(uc.techStack || []).map((x) => `- ${x}`),
    "",
    `## Real-world deployments (2024–2026)`,
    ...(uc.realWorldDeployments?.length
      ? uc.realWorldDeployments.map(
          (d) => `- **${d.name}** (${d.period || "—"}, ${d.company || "—"}): ${d.description}`
        )
      : (uc.examples || []).map((x) => `- ${x}`)),
  ];
  return lines.join("\n");
}

function downloadText(filename, text, mime = "text/plain") {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

  return {
    escapeHtml,
    icon,
    refreshIcons,
    skeleton,
    emptyState,
    difficultyClass,
    tagsHtml,
    usecaseCard,
    domainCard,
    homeView,
    detailView,
    exploreView,
    listPage,
    pathsView,
    compareView,
    glossaryHtml,
    toMarkdown,
    downloadText,
  };
})();
