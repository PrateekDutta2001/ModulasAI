/**
 * app.js — routing, events, and view orchestration.
 * Fetches all content from JSON files in /data.
 */
(function () {
  const DL = window.DataLoader;
  const S = window.AppState;
  const Search = window.Search;
  const ui = window.Render;

  const main = document.getElementById("main");
  const searchInput = document.getElementById("global-search");
  const suggestions = document.getElementById("search-suggestions");
  const toastEl = document.getElementById("toast");
  const glossaryPanel = document.getElementById("glossary-panel");
  const glossaryBody = document.getElementById("glossary-body");
  const headerMenuPanel = document.getElementById("header-menu-panel");
  const menuBtn = document.getElementById("btn-menu");

  let domains = [];
  let index = [];
  let glossary = [];
  let paths = [];
  let indexById = new Map();
  let currentUseCase = null;
  let toastTimer = null;

  function toast(message) {
    toastEl.hidden = false;
    toastEl.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  function updateBadges() {
    const saved = S.getBookmarks().length;
    const cmp = S.getCompare().length;
    const savedBadge = document.getElementById("saved-count");
    const cmpBadge = document.getElementById("compare-count");
    const menuSavedBadge = document.getElementById("menu-saved-count");
    const menuCmpBadge = document.getElementById("menu-compare-count");
    savedBadge.hidden = saved === 0;
    savedBadge.textContent = String(saved);
    cmpBadge.hidden = cmp === 0;
    cmpBadge.textContent = String(cmp);
    if (menuSavedBadge) {
      menuSavedBadge.hidden = saved === 0;
      menuSavedBadge.textContent = String(saved);
    }
    if (menuCmpBadge) {
      menuCmpBadge.hidden = cmp === 0;
      menuCmpBadge.textContent = String(cmp);
    }
  }

  function setHeaderMenuOpen(open) {
    if (!headerMenuPanel || !menuBtn) return;
    headerMenuPanel.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    if (open) ui.refreshIcons();
  }

  function closeHeaderMenu() {
    setHeaderMenuOpen(false);
  }

  function parseHash() {
    const raw = location.hash.replace(/^#/, "") || "/";
    const [pathPart, queryPart = ""] = raw.split("?");
    const path = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;
    const params = Object.fromEntries(new URLSearchParams(queryPart));
    return { path, params };
  }

  function navigate(hash) {
    if (!hash.startsWith("#")) hash = `#${hash}`;
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  async function route() {
    closeHeaderMenu();
    const { path, params } = parseHash();
    main.innerHTML = ui.skeleton(6);
    ui.refreshIcons();

    try {
      if (path === "/" || path === "") await renderHome();
      else if (path === "/explore") await renderExplore(params);
      else if (path.startsWith("/usecase/")) await renderDetail(decodeURIComponent(path.slice("/usecase/".length)));
      else if (path === "/saved") await renderSaved();
      else if (path === "/recent") await renderRecent();
      else if (path === "/compare") await renderCompare();
      else if (path === "/paths") await renderPaths();
      else {
        main.innerHTML = ui.emptyState("Page not found", "That route does not exist.", `<a class="btn btn-primary" href="#/" style="margin-top:1rem">Go home</a>`);
        ui.refreshIcons();
      }
    } catch (err) {
      console.error(err);
      main.innerHTML = ui.emptyState(
        "Could not load data",
        err.message || "Data bundle missing. Make sure js/data.js is loaded before the app.",
        `<button type="button" class="btn btn-primary" onclick="location.reload()" style="margin-top:1rem">Reload</button>`
      );
      ui.refreshIcons();
    }

    updateBadges();
    window.scrollTo(0, 0);
  }

  async function ensureData() {
    if (index.length) return;
    [domains, index, glossary, paths] = await Promise.all([
      DL.loadDomains(),
      DL.loadIndex(),
      DL.loadGlossary(),
      DL.loadLearningPaths(),
    ]);
    indexById = new Map(index.map((e) => [e.id, e]));
    glossaryBody.innerHTML = ui.glossaryHtml(glossary);
  }

  function entriesFromIds(ids) {
    return ids.map((id) => indexById.get(id)).filter(Boolean);
  }

  async function renderHome() {
    await ensureData();
    const recentEntries = entriesFromIds(S.getRecent()).slice(0, 4);
    main.innerHTML = ui.homeView({ domains, index, recentEntries });
    document.getElementById("hero-surprise")?.addEventListener("click", surpriseMe);
    ui.refreshIcons();
  }

  async function renderExplore(params) {
    await ensureData();
    const inputOptions = Search.uniqueValues(index, (e) => e.inputType);
    const outputOptions = Search.uniqueValues(index, (e) => e.outputType);
    const tagFreq = new Map();
    index.forEach((e) => (e.tags || []).forEach((t) => tagFreq.set(t, (tagFreq.get(t) || 0) + 1)));
    const popularTags = [...tagFreq.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);

    const filters = {
      domain: params.domain || "",
      difficulty: params.difficulty || "",
      inputType: params.input || "",
      outputType: params.output || "",
      agent: params.agent || "",
      tag: params.tag || "",
      query: params.q || "",
      sort: params.sort || "alpha",
      _inputOptions: inputOptions,
      _outputOptions: outputOptions,
    };

    let results = Search.filterEntries(index, filters);
    results = Search.sortEntries(results, filters.sort, S.getViewCounts());

    main.innerHTML = ui.exploreView({ domains, results, filters, total: index.length, popularTags });
    wireExploreFilters(filters);
    ui.refreshIcons();
  }

  function wireExploreFilters(current) {
    const sync = () => {
      const q = new URLSearchParams();
      const domain = document.getElementById("filter-domain")?.value;
      const difficulty = document.getElementById("filter-difficulty")?.value;
      const input = document.getElementById("filter-input")?.value;
      const output = document.getElementById("filter-output")?.value;
      const agent = document.getElementById("filter-agent")?.value;
      const query = document.getElementById("filter-query")?.value?.trim();
      const sort = document.getElementById("sort-by")?.value || "alpha";
      if (domain) q.set("domain", domain);
      if (difficulty) q.set("difficulty", difficulty);
      if (input) q.set("input", input);
      if (output) q.set("output", output);
      if (agent) q.set("agent", agent);
      if (current.tag) q.set("tag", current.tag);
      if (query) q.set("q", query);
      if (sort && sort !== "alpha") q.set("sort", sort);
      const qs = q.toString();
      navigate(`#/explore${qs ? `?${qs}` : ""}`);
    };

    ["filter-domain", "filter-difficulty", "filter-input", "filter-output", "filter-agent", "sort-by"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", sync);
    });
    let t;
    document.getElementById("filter-query")?.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(sync, 280);
    });
    document.getElementById("clear-filters")?.addEventListener("click", () => navigate("#/explore"));
    document.querySelectorAll("[data-tag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tag = btn.getAttribute("data-tag");
        const q = new URLSearchParams(location.hash.split("?")[1] || "");
        if (q.get("tag") === tag) q.delete("tag");
        else q.set("tag", tag);
        navigate(`#/explore?${q.toString()}`);
      });
    });
  }

  async function renderDetail(id) {
    await ensureData();
    const uc = await DL.loadUseCase(id, index);
    currentUseCase = uc;
    S.pushRecent(id);
    S.incrementView(id);
    const related = await DL.loadUseCases(uc.relatedUseCases || [], index);
    const relatedEntries = (uc.relatedUseCases || [])
      .map((rid) => indexById.get(rid) || related.find((r) => r.id === rid))
      .filter(Boolean)
      .map((r) => ({
        id: r.id,
        title: r.title,
        domain: r.domain,
        summary: r.summary,
        tags: r.tags || [],
        difficulty: r.difficulty,
        agentRequired: r.agentRequired,
      }));

    main.innerHTML = ui.detailView(uc, relatedEntries);
    wireTabs();
    document.querySelector("[data-copy-arch]")?.addEventListener("click", async () => {
      const text = document.getElementById("arch-clipboard")?.value || "";
      try {
        await navigator.clipboard.writeText(text);
        toast("Architecture copied");
      } catch {
        toast("Copy failed");
      }
    });
    ui.refreshIcons();
  }

  function wireTabs() {
    const tabs = [...main.querySelectorAll("[data-tab]")];
    const panels = [...main.querySelectorAll("[data-panel]")];
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const id = tab.getAttribute("data-tab");
        tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
        panels.forEach((p) => {
          p.hidden = p.getAttribute("data-panel") !== id;
        });
      });
    });
  }

  async function renderSaved() {
    await ensureData();
    main.innerHTML = ui.listPage("My saved use cases", "Bookmarks are stored locally in this browser.", entriesFromIds(S.getBookmarks()));
    ui.refreshIcons();
  }

  async function renderRecent() {
    await ensureData();
    main.innerHTML = ui.listPage("Recently viewed", "Your latest blueprint visits on this device.", entriesFromIds(S.getRecent()));
    ui.refreshIcons();
  }

  async function renderCompare() {
    await ensureData();
    const ids = S.getCompare();
    const cases = await DL.loadUseCases(ids, index);
    cases.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
    main.innerHTML = ui.compareView(cases);
    document.getElementById("clear-compare")?.addEventListener("click", () => {
      S.clearCompare();
      updateBadges();
      route();
    });
    ui.refreshIcons();
  }

  async function renderPaths() {
    await ensureData();
    main.innerHTML = ui.pathsView(paths, indexById);
    ui.refreshIcons();
  }

  function surpriseMe() {
    if (!index.length) return;
    const pick = index[Math.floor(Math.random() * index.length)];
    navigate(`#/usecase/${pick.id}`);
  }

  function wireSearch() {
    let active = -1;
    let items = [];

    const hide = () => {
      suggestions.hidden = true;
      suggestions.innerHTML = "";
      searchInput.setAttribute("aria-expanded", "false");
      active = -1;
    };

    const show = (list) => {
      items = list;
      if (!list.length) return hide();
      suggestions.hidden = false;
      searchInput.setAttribute("aria-expanded", "true");
      suggestions.innerHTML = list
        .map(
          (e, i) => `
        <li role="option" id="sug-${i}">
          <button type="button" data-id="${ui.escapeHtml(e.id)}" aria-selected="${i === active}">
            <span class="sug-title">${ui.escapeHtml(e.title)}</span>
            <span class="sug-meta">${ui.escapeHtml(e.domain)} · ${ui.escapeHtml(e.difficulty)}</span>
          </button>
        </li>`
        )
        .join("");
      suggestions.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          navigate(`#/usecase/${btn.getAttribute("data-id")}`);
          searchInput.value = "";
          hide();
        });
      });
    };

    searchInput.addEventListener("input", async () => {
      await ensureData();
      show(Search.searchIndex(index, searchInput.value, 8));
    });

    searchInput.addEventListener("keydown", (e) => {
      if (suggestions.hidden) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        active = Math.min(active + 1, items.length - 1);
        show(items);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        active = Math.max(active - 1, 0);
        show(items);
      } else if (e.key === "Enter" && active >= 0 && items[active]) {
        e.preventDefault();
        navigate(`#/usecase/${items[active].id}`);
        searchInput.value = "";
        hide();
      } else if (e.key === "Escape") hide();
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".header-search")) hide();
    });
  }

  function syncThemeButton() {
    const dark = S.getTheme() === "dark";
    const btn = document.getElementById("btn-theme");
    if (btn) {
      btn.title = dark ? "Switch to light mode" : "Switch to dark mode";
      btn.setAttribute("aria-label", btn.title);
    }
    const menuLabel = document.querySelector(".menu-theme-label");
    if (menuLabel) menuLabel.textContent = dark ? "Light mode" : "Dark mode";
  }

  function toggleTheme() {
    S.toggleTheme();
    syncThemeButton();
    toast(S.getTheme() === "dark" ? "Dark mode" : "Light mode");
  }

  function wireGlobalActions() {
    document.getElementById("btn-theme")?.addEventListener("click", toggleTheme);
    document.getElementById("menu-theme")?.addEventListener("click", () => {
      toggleTheme();
      closeHeaderMenu();
    });
    document.getElementById("btn-surprise")?.addEventListener("click", async () => {
      await ensureData();
      surpriseMe();
    });
    document.getElementById("menu-surprise")?.addEventListener("click", async () => {
      await ensureData();
      surpriseMe();
      closeHeaderMenu();
    });
    document.getElementById("btn-glossary")?.addEventListener("click", () => openGlossary(true));
    document.getElementById("menu-glossary")?.addEventListener("click", () => {
      openGlossary(true);
      closeHeaderMenu();
    });
    glossaryPanel.querySelectorAll("[data-close-glossary]").forEach((el) => {
      el.addEventListener("click", () => openGlossary(false));
    });
    menuBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = headerMenuPanel?.hasAttribute("hidden");
      setHeaderMenuOpen(Boolean(open));
    });
    headerMenuPanel?.querySelectorAll("a.menu-item").forEach((a) => {
      a.addEventListener("click", () => closeHeaderMenu());
    });
    document.addEventListener("click", (e) => {
      if (!headerMenuPanel?.hidden && !e.target.closest(".header-actions-wrap")) {
        closeHeaderMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !e.target.matches("input, textarea, select")) {
        e.preventDefault();
        searchInput.focus();
      }
      if (e.key === "Escape") {
        if (!glossaryPanel.hidden) openGlossary(false);
        else closeHeaderMenu();
      }
    });

    document.body.addEventListener("click", (e) => {
      const bookmarkBtn = e.target.closest("[data-bookmark]");
      if (bookmarkBtn) {
        e.preventDefault();
        const id = bookmarkBtn.getAttribute("data-bookmark");
        S.toggleBookmark(id);
        updateBadges();
        toast(S.getBookmarks().includes(id) ? "Saved" : "Removed from saved");
        if (location.hash.startsWith("#/saved") || location.hash.startsWith("#/usecase/")) route();
        return;
      }

      const compareBtn = e.target.closest("[data-compare]");
      if (compareBtn) {
        e.preventDefault();
        const id = compareBtn.getAttribute("data-compare");
        const { list, error } = S.toggleCompare(id);
        updateBadges();
        if (error) toast(error);
        else toast(list.includes(id) ? "Added to compare" : "Removed from compare");
        return;
      }

      const removeCmp = e.target.closest("[data-remove-compare]");
      if (removeCmp) {
        S.removeFromCompare(removeCmp.getAttribute("data-remove-compare"));
        updateBadges();
        route();
        return;
      }

      const exportBtn = e.target.closest("[data-export]");
      if (exportBtn) {
        const type = exportBtn.getAttribute("data-export");
        if (type === "print") {
          main.querySelectorAll("[data-panel]").forEach((p) => {
            p.hidden = false;
          });
          window.print();
          return;
        }
        if (!currentUseCase) return;
        if (type === "json") {
          ui.downloadText(`${currentUseCase.id}.json`, JSON.stringify(currentUseCase, null, 2), "application/json");
          toast("JSON downloaded");
        } else if (type === "md") {
          ui.downloadText(`${currentUseCase.id}.md`, ui.toMarkdown(currentUseCase), "text/markdown");
          toast("Markdown downloaded");
        }
      }
    });
  }

  function openGlossary(open) {
    glossaryPanel.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) ui.refreshIcons();
  }

  async function init() {
    S.setTheme(S.getTheme());
    syncThemeButton();
    updateBadges();
    wireSearch();
    wireGlobalActions();
    window.addEventListener("hashchange", route);
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) closeHeaderMenu();
    });

    if (!location.hash) history.replaceState(null, "", "#/");
    await route();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
