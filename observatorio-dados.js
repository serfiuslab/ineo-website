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

export function network(works, people, minimum = 1, cross = false) {
  const byId = new Map(people.map(person => [person.id, person]));
  const nodes = new Map(people.map(person => [person.id, { ...person, works: [], edges: [] }]));
  const pairs = new Map();
  for (const work of works) {
    const authors = [...new Set(work.authors)].filter(id => byId.has(id)).sort();
    for (const id of authors) nodes.get(id).works.push(work);
    for (let i = 0; i < authors.length; i++) {
      for (let j = i + 1; j < authors.length; j++) {
        const [a, b] = [authors[i], authors[j]];
        if (cross && byId.get(a).hub === byId.get(b).hub) continue;
        const key = a + ':' + b;
        if (!pairs.has(key)) pairs.set(key, { a, b, works: [] });
        pairs.get(key).works.push(work);
      }
    }
  }
  const edges = [...pairs.values()].filter(edge => edge.works.length >= minimum);
  const matrix = new Map();
  for (const edge of edges) {
    nodes.get(edge.a).edges.push(edge);
    nodes.get(edge.b).edges.push(edge);
    const key = [byId.get(edge.a).hub, byId.get(edge.b).hub].sort().join(':');
    if (!matrix.has(key)) matrix.set(key, new Set());
    edge.works.forEach(work => matrix.get(key).add(work));
  }
  const visited = new Set();
  let components = 0;
  for (const id of nodes.keys()) {
    if (visited.has(id)) continue;
    components++;
    const queue = [id];
    visited.add(id);
    for (const member of queue) {
      for (const edge of nodes.get(member).edges) {
        const next = edge.a === member ? edge.b : edge.a;
        if (visited.has(next)) continue;
        visited.add(next);
        queue.push(next);
      }
    }
  }
  const size = nodes.size;
  return { nodes, edges, matrix, components, density: size > 1 ? 2 * edges.length / (size * (size - 1)) : 0 };
}

// Update roster labels without changing the publication snapshot or its author IDs.
export async function withCurrentRoster(people) {
  try {
    const response = await fetch('content/researchers.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Roster HTTP ${response.status}`);
    const { researchers } = await response.json();
    const current = new Map(researchers.map(person => [person.orcid, person]));
    return people.map(person => ({ ...person, ...current.get(person.orcid ?? person.id) }));
  } catch (error) {
    console.warn('Current roster unavailable:', error);
    return people;
  }
}
