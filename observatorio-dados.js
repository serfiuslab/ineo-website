export const normalize = value => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export function normalizeWorks(input, allowed, metadata = new Map()) {
  const byKey = new Map();
  const byId = new Map();
  const result = new Set();
  for (const item of input) {
    const doi = String(item.doi ?? '').replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '').trim().toLowerCase();
    const id = /^https:\/\/openalex\.org\/W\d+$/.test(item.openalexId) ? item.openalexId : '';
    if ((!doi && !id) || !item.title) continue;
    const extra = metadata.get(id) ?? null;
    const authors = (item.matchedResearchers ?? []).filter(orcid => allowed.has(orcid));
    const other = doi && byKey.get(doi);
    const sameId = id && byId.get(id);
    const existing = other || sameId;
    const work = existing || { id, doi, title: item.title, year: item.year, date: item.date,
      journal: item.journal || '', authors: [], topics: [], oa: typeof item.openAccess === 'boolean' ? (item.openAccess ? 'open' : 'closed') : null, extra };
    work.id ||= id;
    work.doi ||= doi;
    work.extra ||= extra;
    work.authors = [...new Set([...work.authors, ...authors, ...(other && sameId && other !== sameId ? sameId.authors : [])])];
    work.topics = [...new Set([...work.topics, ...(extra?.topics ?? []), ...[item.topic].filter(Boolean)])];
    if (other && sameId && other !== sameId) {
      result.delete(sameId);
      for (const [key, value] of byId) if (value === sameId) byId.set(key, work);
      for (const [key, value] of byKey) if (value === sameId) byKey.set(key, work);
    }
    result.add(work);
    if (doi) byKey.set(doi, work);
    if (id) byId.set(id, work);
  }
  return [...result].filter(work => work.authors.length);
}

export function filteredWorks(works, people, filters) {
  const eligible = new Set(people.filter(person => (!filters.hub || person.hub === filters.hub)
    && (!filters.institution || person.institution === filters.institution)
    && (!filters.person || person.id === filters.person)).map(person => person.id));
  return works.filter(work => (!filters.from || work.year >= Number(filters.from))
    && (!filters.to || work.year <= Number(filters.to))
    && (!filters.topic || work.topics.includes(filters.topic))
    && (!filters.oa || (filters.oa === 'any-open' ? work.oa === 'open' :
      filters.oa === 'unknown' ? work.oa === null :
        (work.extra?.status ?? work.oa) === filters.oa))
    && work.authors.some(id => eligible.has(id)));
}

export function counts(items, keys) {
  const totals = new Map();
  for (const item of items) {
    for (const key of new Set(keys(item).filter(value => value !== '' && value != null))) {
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
  }
  return [...totals].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(b[0]));
}
