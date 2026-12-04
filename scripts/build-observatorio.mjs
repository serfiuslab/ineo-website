import fs from 'node:fs/promises';
import { normalizeWorks } from '../observatorio-dados.js';

const read = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const [sourceFile, option] = process.argv.slice(2);
if (!sourceFile) throw new Error('Usage: node scripts/build-observatorio.mjs OPENALEX_CATALOGUE [--enrich]');
const source = await read(sourceFile);
const registry = await read('content/researchers.json');
const roster = await read('content/network.json');
const curated = await read('content/publications.json');
const destination = 'content/observatorio.json';
if (source.schemaVersion !== 1 || !source.publications?.length || source.source !== 'OpenAlex') throw new Error('Invalid or empty source catalogue');
const metadata = new Map();
let priorEnrichment = null;
try {
  const previous = await read(destination);
  if (previous.schemaVersion !== 1) throw new Error('Unexpected prior snapshot schema');
  priorEnrichment = previous.enrichedAt;
  for (const work of previous.works ?? []) {
    if (work.extra) metadata.set(work.id, work.extra);
  }
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
let refreshedAt = null;
if (option === '--enrich') {
  const ids = [...new Set(source.publications.map(work => work.openalexId).filter(id => /^https:\/\/openalex\.org\/W\d+$/.test(id)))];
  for (let i = 0; i < ids.length; i += 50) {
    const batch = ids.slice(i, i + 50).map(id => id.split('/').pop());
    const url = new URL('https://api.openalex.org/works');
    url.searchParams.set('filter', 'openalex:' + batch.join('|'));
    url.searchParams.set('per_page', String(batch.length));
    url.searchParams.set('select', 'id,cited_by_count,topics,keywords,authorships,open_access,abstract_inverted_index');
    let response;
    for (let attempt = 0; attempt < 3; attempt++) {
      response = await fetch(url, {
        headers: process.env.OPENALEX_API_KEY ? { Authorization: 'Bearer ' + process.env.OPENALEX_API_KEY } : {},
        signal: AbortSignal.timeout(25000)
      });
      if (response.ok || (response.status !== 429 && response.status < 500)) break;
      await new Promise(resolve => setTimeout(resolve, 1000 * 2 ** attempt));
    }
    if (!response.ok) throw new Error(`OpenAlex HTTP ${response.status}; existing observatory snapshot preserved`);
    const { results } = await response.json();
    if (!Array.isArray(results)) throw new Error('Invalid enrichment response');
    for (const raw of results) {
      const abstract = [];
      for (const [word, positions] of Object.entries(raw.abstract_inverted_index ?? {})) {
        for (const position of positions) if (Number.isInteger(position) && position < 2000) abstract[position] = word;
      }
      metadata.set(raw.id, {
        citations: Number.isInteger(raw.cited_by_count) ? raw.cited_by_count : null,
        topics: (raw.topics ?? []).map(item => item.display_name).filter(Boolean),
        keywords: (raw.keywords ?? []).map(item => item.display_name).filter(Boolean),
        abstract: abstract.join(' '),
        countries: [...new Set((raw.authorships ?? []).flatMap(item => item.countries ?? []))].sort(),
        status: typeof raw.open_access?.is_oa === 'boolean' ? (raw.open_access.oa_status || (raw.open_access.is_oa ? 'open' : 'closed')) : null,
      });
    }
    console.log(`OpenAlex: ${Math.min(i + 50, ids.length)}/${ids.length} IDs processed`);
  }
  refreshedAt = new Date().toISOString();
}
const profiles = new Map(source.researchers.map(person => [person.orcid, person.openalexId]));
const identities = new Map([...registry.researchers, ...registry.pendingOrcids].map(person => [person.name, person]));
const people = roster.researchers.map((person, i) => {
  const identity = identities.get(person.name);
  if (!identity) throw new Error(`Roster identity missing: ${person.name}`);
  const orcid = identity.orcid ?? null;
  return { name:person.name, institution:person.institution, hub:person.hub, orcid, id:orcid ?? `pending-${i + 1}`, profile:profiles.get(orcid) ?? null };
});
const allowed = new Set(people.filter(person => person.orcid).map(person => person.orcid));
const works = normalizeWorks(source.publications, allowed, metadata);
const snapshot = {
  schemaVersion: 1, source: 'OpenAlex', generatedAt: source.generatedAt,
  enrichedAt: refreshedAt ?? priorEnrichment, periodStart: source.periodStart,
  historical: source.historicalTrend, people, works,
  curatedCount: curated.publications.filter(work => work.verified === true).length
};
const temporary = destination + '.tmp';
await fs.writeFile(temporary, JSON.stringify(snapshot) + '\n');
await fs.rename(temporary, destination);
console.log(`Observatory snapshot: ${works.length} works, ${works.filter(work => work.extra).length} enriched.`);
