/**
 * dataLoader.js — reads bundled data from js/data.js (window.AppData).
 * No fetch() — works on GitHub Pages and when opening index.html locally.
 */
window.DataLoader = (function () {
  function data() {
    if (!window.AppData) {
      throw new Error("Data not loaded. Include js/data.js before dataLoader.js.");
    }
    return window.AppData;
  }

  function loadDomains() {
    return Promise.resolve(data().domains || []);
  }

  function loadIndex() {
    return Promise.resolve(data().index || []);
  }

  function loadGlossary() {
    return Promise.resolve(data().glossary || []);
  }

  function loadLearningPaths() {
    return Promise.resolve(data().paths || []);
  }

  function loadDomainFile(fileName) {
    const list = data().usecases?.[fileName];
    if (!list) throw new Error(`Use case file not found: ${fileName}`);
    return Promise.resolve(list);
  }

  async function loadUseCase(id, indexEntries) {
    let entry = (indexEntries || []).find((u) => u.id === id);
    if (!entry) {
      const index = await loadIndex();
      entry = index.find((u) => u.id === id);
    }
    if (!entry) throw new Error(`Use case not found: ${id}`);

    const list = await loadDomainFile(entry.file);
    const uc = list.find((u) => u.id === id);
    if (!uc) throw new Error(`Use case missing from ${entry.file}: ${id}`);
    return uc;
  }

  async function loadUseCases(ids, indexEntries) {
    const results = await Promise.all(
      ids.map(async (id) => {
        try {
          return await loadUseCase(id, indexEntries);
        } catch {
          return null;
        }
      })
    );
    return results.filter(Boolean);
  }

  return {
    loadDomains,
    loadIndex,
    loadGlossary,
    loadLearningPaths,
    loadDomainFile,
    loadUseCase,
    loadUseCases,
  };
})();
