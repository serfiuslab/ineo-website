import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { collectOpenAlex, formatWork, isValidOrcid, HISTORICAL_TREND_START_DATE, RENEWED_INEO_START_DATE, validateResearchers } from './sync-openalex.mjs';

const root = path.resolve(import.meta.dirname, '..');
const registry = JSON.parse(fs.readFileSync(path.join(root, 'content/researchers.json'), 'utf8'));
const network = JSON.parse(fs.readFileSync(path.join(root, 'content/network.json'), 'utf8'));
validateResearchers(registry.researchers);
assert.equal(registry.researchers.length, 101);
assert.equal(registry.pendingOrcids.length, 2);
assert.equal(registry.researchers.length + registry.pendingOrcids.length, network.researchers.length);
const researcherKey = person => [person.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), person.institution, person.hub].join('|');
assert.deepEqual(
  [...registry.researchers, ...registry.pendingOrcids].map(researcherKey).sort(),
  network.researchers.map(researcherKey).sort(),
  'Every network researcher must belong to the OpenAlex cohort or the pending-ORCID list'
);
assert.deepEqual(registry.pendingOrcids.map(person => person.name), ['Helder Nunes da Cunha', 'Joao Mariz Guimaraes Neto']);
assert.ok(!isValidOrcid('0000-0000-0000-0000'));

const [one, two] = registry.researchers;
const work = (number, year = 2026) => ({
  id: `https://openalex.org/W${100000 + number}`,
  doi: `https://doi.org/10.1234/STUDY-${number}`,
  title: `Study ${number}`,
  publication_year: year,
  publication_date: `${year}-05-02`,
  type: 'article',
  authorships: [{ author: { display_name: 'Test Author' } }],
  primary_location: { source: { display_name: 'Example Journal' } },
  primary_topic: { display_name: 'Materials science' },
  open_access: { is_oa: true }
});
assert.equal(formatWork({ ...work(1), type: 'preprint' }, one), null);
assert.equal(formatWork(work(1), one).doi, '10.1234/STUDY-1');
assert.equal(RENEWED_INEO_START_DATE, '2025-05-01');
assert.equal(HISTORICAL_TREND_START_DATE, '2000-01-01');
assert.equal(formatWork({ ...work(3, 2025), publication_date: '2025-04-30' }, one), null, 'Before project start');
assert.ok(formatWork({ ...work(3, 2025), publication_date: '2025-05-01' }, one), 'Project start is inclusive');
assert.equal(formatWork({ ...work(3, 2025), publication_date: null }, one), null, 'Unknown date within 2025 is not enough');
assert.equal(formatWork(work(3, 2024), one), null, 'Older works are excluded even when returned by API');
assert.ok(formatWork(work(3, 2024), one, { periodStart: HISTORICAL_TREND_START_DATE }), 'Historical trend admits pre-renewal records');
assert.equal(formatWork(work(3, 1999), one, { periodStart: HISTORICAL_TREND_START_DATE }), null, 'Pre-2000 records are excluded');

let retried = false;
let requestedSecondPage = false;
const fetchImpl = async url => {
  const slug = String(url);
  const target = new URL(slug);
  const success = body => ({ status: 200, ok: true, headers: new Headers(), json: async () => body });
  if (target.pathname.startsWith('/authors/orcid:')) {
    if (target.pathname.endsWith(two.orcid) && !retried) {
      retried = true;
      return { status: 429, ok: false, headers: new Headers({ 'retry-after': '0' }) };
    }
    return success({ id: `https://openalex.org/A${target.pathname.endsWith(one.orcid) ? 1 : 2}`, display_name: 'Test Author' });
  }
  const researcher = target.searchParams.get('filter')?.match(/orcid:([^,]+)/)?.[1];
  assert.ok(target.searchParams.get('filter')?.includes(`from_publication_date:${HISTORICAL_TREND_START_DATE}`), 'Historical cutoff must be applied at the API');
  const page = Number(target.searchParams.get('page'));
  if (researcher === one.orcid) {
    if (page === 2) requestedSecondPage = true;
    return success({
      meta: { count: 101 },
      results: page === 1 ? Array.from({ length: 100 }, (_, i) => work(i + 1)) : [work(101, 2025)]
    });
  }
  if (researcher === two.orcid) return success({ meta: { count: 6 }, results: [work(1), work(102, 2024), { ...work(103, 2025), publication_date: '2025-04-30' }, work(104, 2000), work(105, 2001), work(106, 1999)] });
  throw new Error(`Unexpected mock URL: ${slug}`);
};

const result = await collectOpenAlex([one, two], {
  fetchImpl, wait: async () => {}, now: new Date('2026-11-27T12:00:00Z'), log: () => {}, pendingOrcids: registry.pendingOrcids
});
assert.ok(retried, 'HTTP 429 recovery was not exercised');
assert.ok(requestedSecondPage, 'Basic page-based pagination was not exercised');
assert.equal(result.researchers.length, 2);
assert.equal(result.coverage.rosterTotal, 4);
assert.equal(result.coverage.queriedOrcids, 2);
assert.deepEqual(result.coverage.pendingOrcids.map(person => person.name), ['Helder Nunes da Cunha', 'Joao Mariz Guimaraes Neto']);
assert.equal(result.publications.length, 101, 'Duplicate DOI and pre-start works must be excluded');
assert.equal(result.publications[0].year, 2026);
assert.equal(result.publications.at(-1).year, 2025);
assert.deepEqual(result.publications.find(item => item.doi === '10.1234/STUDY-1').matchedResearchers, [one.orcid, two.orcid]);
assert.equal(result.generatedAt, '2026-11-27T12:00:00.000Z');
assert.equal(result.periodStart, '2025-05-01');
assert.ok(result.publications.every(item => item.date >= RENEWED_INEO_START_DATE));
assert.ok(result.publications.every(item => item.source === 'openalex' && item.verified === false));
assert.equal(result.historicalTrend.periodStart, '2000-01-01');
assert.equal(result.historicalTrend.years.length, 27, 'Historical series must include every year from 2000 to 2026');
assert.deepEqual(result.historicalTrend.years.slice(0, 2).map(item => item.count), [1, 1]);
assert.equal(result.historicalTrend.years.find(item => item.year === 2024).count, 1);
assert.equal(result.historicalTrend.years.find(item => item.year === 2025).count, 2, 'Pre-renewal 2025 article is counted in the historical trend');
assert.equal(result.historicalTrend.years.at(-1).count, 100, 'Duplicate works across researchers count once');
assert.equal(result.historicalTrend.total, 105, 'Historical total includes all unique post-2000 records, not the 2025 catalogue alone');

console.log(`OpenAlex sync tests passed: ${registry.researchers.length} valid ORCIDs, ${registry.pendingOrcids.length} pending, network-roster alignment, dual cutoffs, retries, pagination, annual totals and DOI deduplication.`);
