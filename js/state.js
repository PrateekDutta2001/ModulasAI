/**
 * state.js — localStorage-backed preferences and personalization.
 */
window.AppState = (function () {
  const prefix = () => window.AppConfig?.storagePrefix || "modulasai";
  const KEYS = {
    theme: () => `${prefix()}.theme`,
    bookmarks: () => `${prefix()}.bookmarks`,
    recent: () => `${prefix()}.recent`,
    views: () => `${prefix()}.views`,
    compare: () => `${prefix()}.compare`,
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getTheme() {
    return localStorage.getItem(KEYS.theme()) || "light";
  }

  function setTheme(theme) {
    localStorage.setItem(KEYS.theme(), theme);
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const next = getTheme() === "dark" ? "light" : "dark";
    setTheme(next);
    return next;
  }

  function getBookmarks() {
    return readJson(KEYS.bookmarks(), []);
  }

  function isBookmarked(id) {
    return getBookmarks().includes(id);
  }

  function toggleBookmark(id) {
    const set = new Set(getBookmarks());
    if (set.has(id)) set.delete(id);
    else set.add(id);
    const list = [...set];
    writeJson(KEYS.bookmarks(), list);
    return list;
  }

  function getRecent() {
    return readJson(KEYS.recent(), []);
  }

  function pushRecent(id) {
    const next = [id, ...getRecent().filter((x) => x !== id)].slice(0, 12);
    writeJson(KEYS.recent(), next);
    return next;
  }

  function getViewCounts() {
    return readJson(KEYS.views(), {});
  }

  function incrementView(id) {
    const views = getViewCounts();
    views[id] = (views[id] || 0) + 1;
    writeJson(KEYS.views(), views);
    return views[id];
  }

  function getViewCount(id) {
    return getViewCounts()[id] || 0;
  }

  function getCompare() {
    return readJson(KEYS.compare(), []);
  }

  function toggleCompare(id) {
    let list = getCompare();
    if (list.includes(id)) {
      list = list.filter((x) => x !== id);
    } else {
      if (list.length >= 3) return { list, error: "Compare supports up to 3 use cases." };
      list = [...list, id];
    }
    writeJson(KEYS.compare(), list);
    return { list, error: null };
  }

  function clearCompare() {
    writeJson(KEYS.compare(), []);
    return [];
  }

  function removeFromCompare(id) {
    const list = getCompare().filter((x) => x !== id);
    writeJson(KEYS.compare(), list);
    return list;
  }

  return {
    getTheme,
    setTheme,
    toggleTheme,
    getBookmarks,
    isBookmarked,
    toggleBookmark,
    getRecent,
    pushRecent,
    getViewCounts,
    incrementView,
    getViewCount,
    getCompare,
    toggleCompare,
    clearCompare,
    removeFromCompare,
  };
})();
