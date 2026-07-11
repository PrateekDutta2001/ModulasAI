/**
 * search.js — fuzzy/live search + filtering + sorting.
 */
window.Search = (function () {
  function normalize(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function fuzzyScore(query, text) {
    const q = normalize(query).trim();
    const t = normalize(text);
    if (!q) return 1;
    if (!t) return 0;
    if (t.includes(q)) return 100 + (t.startsWith(q) ? 20 : 0) - Math.min(t.length, 40);

    let ti = 0;
    let score = 0;
    for (let qi = 0; qi < q.length; qi++) {
      const ch = q[qi];
      const found = t.indexOf(ch, ti);
      if (found === -1) return 0;
      score += 2;
      if (found === ti) score += 3;
      ti = found + 1;
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    for (const tok of tokens) {
      if (t.includes(tok)) score += 15;
    }
    return score;
  }

  function searchIndex(entries, query, limit = 8) {
    const q = query.trim();
    if (!q) return [];
    return entries
      .map((e) => {
        const hay = [e.title, e.summary, e.domain, e.subdomain, ...(e.tags || [])].join(" ");
        const score = fuzzyScore(q, hay) + fuzzyScore(q, e.title) * 2;
        return { entry: e, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((x) => x.entry);
  }

  function filterEntries(entries, filters = {}) {
    const {
      domain = "",
      difficulty = "",
      inputType = "",
      outputType = "",
      agent = "",
      tag = "",
      query = "",
    } = filters;

    let list = entries.slice();

    if (domain) list = list.filter((e) => e.domainId === domain || e.domain === domain);
    if (difficulty) list = list.filter((e) => e.difficulty === difficulty);
    if (inputType) list = list.filter((e) => normalize(e.inputType).includes(normalize(inputType)));
    if (outputType) list = list.filter((e) => normalize(e.outputType).includes(normalize(outputType)));
    if (agent === "yes") list = list.filter((e) => e.agentRequired);
    if (agent === "no") list = list.filter((e) => !e.agentRequired);
    if (tag) list = list.filter((e) => (e.tags || []).some((t) => normalize(t) === normalize(tag)));

    if (query.trim()) {
      list = list
        .map((e) => {
          const hay = [e.title, e.summary, e.domain, ...(e.tags || [])].join(" ");
          return { e, score: fuzzyScore(query, hay) + fuzzyScore(query, e.title) * 2 };
        })
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((x) => x.e);
    }

    return list;
  }

  function sortEntries(entries, sort, viewCounts = {}) {
    const list = entries.slice();
    const complexityRank = { Low: 1, Medium: 2, High: 3 };
    const difficultyRank = { Beginner: 1, Intermediate: 2, Advanced: 3 };

    switch (sort) {
      case "alpha":
        list.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "difficulty":
        list.sort(
          (a, b) =>
            (difficultyRank[a.difficulty] || 0) - (difficultyRank[b.difficulty] || 0) ||
            a.title.localeCompare(b.title)
        );
        break;
      case "complexity":
        list.sort(
          (a, b) =>
            (complexityRank[a.buildComplexity] || 0) - (complexityRank[b.buildComplexity] || 0) ||
            a.title.localeCompare(b.title)
        );
        break;
      case "popular":
        list.sort(
          (a, b) => (viewCounts[b.id] || 0) - (viewCounts[a.id] || 0) || a.title.localeCompare(b.title)
        );
        break;
      default:
        break;
    }
    return list;
  }

  function uniqueValues(entries, keyFn) {
    const set = new Set();
    for (const e of entries) {
      const v = keyFn(e);
      if (Array.isArray(v)) v.forEach((x) => set.add(x));
      else if (v) set.add(v);
    }
    return [...set].sort((a, b) => String(a).localeCompare(String(b)));
  }

  return { fuzzyScore, searchIndex, filterEntries, sortEntries, uniqueValues };
})();
