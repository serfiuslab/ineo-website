import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { degreeLevels, filterTheses, isEligibleDefense, researcherRoles, thesesCsv } from '../teses.js';

const root = path.resolve(import.meta.dirname, '..');
const htmlFiles = ['index.html', 'pesquisa.html', 'publicacoes.html', 'teses.html', 'observatorio.html', 'ineo-global.html', 'faq.html', 'noticias.html', 'historia.html', 'galeria.html', 'galeria-2023.html', 'galeria-2024.html', 'galeria-2026.html', 'encontro.html', 'laboratorio.html'];
const htmlSources = Object.fromEntries(htmlFiles.map(file => [file, fs.readFileSync(path.join(root, file), 'utf8')]));
const html = htmlSources['index.html'];
const researchHtml = htmlSources['pesquisa.html'];
const publicationsHtml = htmlSources['publicacoes.html'];
const js = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
const subpageCss = fs.readFileSync(path.join(root, 'subpages.css'), 'utf8');
const historyJs = fs.readFileSync(path.join(root, 'history.js'), 'utf8');
const galleryJs = fs.readFileSync(path.join(root, 'gallery.js'), 'utf8');
const albumJs = fs.readFileSync(path.join(root, 'album.js'), 'utf8');
const laboratoryJs = fs.readFileSync(path.join(root, 'laboratorio.js'), 'utf8');
const laboratoryCss = fs.readFileSync(path.join(root, 'laboratorio.css'), 'utf8');
const publications = JSON.parse(fs.readFileSync(path.join(root, 'content/publications.json'), 'utf8'));
const researchers = JSON.parse(fs.readFileSync(path.join(root, 'content/researchers.json'), 'utf8'));
const network = JSON.parse(fs.readFileSync(path.join(root, 'content/network.json'), 'utf8'));
const openalex = JSON.parse(fs.readFileSync(path.join(root, 'content/openalex.json'), 'utf8'));

for (const [filename, source] of Object.entries(htmlSources)) {
  assert.ok(source.startsWith('<!doctype html>'), `Missing HTML doctype in ${filename}`);
  assert.ok(source.includes('assets/ineo-logo.png'), `Missing official logo in ${filename}`);
  const desktopNavigation = source.match(/<nav class="desktop-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(desktopNavigation?.includes('href="galeria.html" data-i18n="navGallery"') || desktopNavigation?.includes('href="galeria.html" aria-current="page" data-i18n="navGallery"'), `Gallery link missing from desktop navigation in ${filename}`);
  const mobileNavigation = source.match(/<nav class="mobile-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  for (const navigation of [desktopNavigation, mobileNavigation]) {
    assert.equal(navigation?.match(/href="noticias\.html"/g)?.length, 1, `Expected one news link in each menu in ${filename}`);
  }
  const localIds = new Set([...source.matchAll(/\bid="([^"]+)"/g)].map(item => item[1]));
  for (const [, target] of source.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(localIds.has(target), `Missing anchor #${target} in ${filename}`);
  }
  for (const [, target] of source.matchAll(/(?:href|src)="([^"#]+\.html)(?:#[^"]*)?"/g)) {
    assert.ok(htmlFiles.includes(target), `Unknown internal page ${target} in ${filename}`);
  }
  for (const [, targetFile, anchor] of source.matchAll(/href="([^"#]+\.html)#([^"]+)"/g)) {
    assert.ok(htmlSources[targetFile]?.includes(`id="${anchor}"`), `Invalid link ${targetFile}#${anchor} in ${filename}`);
  }
}
assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'), 'Reduced-motion styles missing');
assert.ok(subpageCss.includes('@media (prefers-reduced-motion: reduce)'), 'Reduced-motion styles missing for editorial pages');
assert.ok(laboratoryCss.includes('@media (prefers-reduced-motion: reduce)'), 'Reduced-motion styles missing in Virtual Laboratory');
assert.ok(fs.existsSync(path.join(root, 'assets/ineo-logo.png')), 'Official logo is missing');
assert.ok(Array.isArray(publications.publications), 'Invalid publications file');
assert.equal(researchers.schemaVersion, 1, 'Unknown researcher registry version');
assert.equal(researchers.researchers.length, 101, 'Expected 101 supplied ORCID search profiles');
assert.equal(researchers.pendingOrcids?.length, 2, 'Expected two network researchers without a located ORCID');
assert.equal(new Set(researchers.researchers.map(person => person.orcid)).size, 101, 'Repeated researcher ORCIDs');
assert.equal(network.schemaVersion, 1, 'Unknown network directory schema');
assert.equal(network.researchers.length, 103, 'Expected the 103 researcher records supplied for the network map');
const rosterIdentity = person => [person.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), person.institution, person.hub].join('|');
assert.deepEqual(
  [...researchers.researchers, ...researchers.pendingOrcids].map(rosterIdentity).sort(),
  network.researchers.map(rosterIdentity).sort(),
  'The ORCID registry and pending names must cover all 103 network members'
);
const hubIds = ['campinas', 'north', 'parana', 'prudente', 'rio-minas', 'sao-carlos', 'santa-catarina', 'sao-paulo'];
const hubCounts = [8, 16, 14, 12, 11, 17, 10, 15];
for (const [index, hub] of hubIds.entries()) {
  assert.equal(network.researchers.filter(person => person.hub === hub).length, hubCounts[index], `Researcher count mismatch in hub ${hub}`);
}
assert.equal(new Set(network.researchers.map(person => person.institution)).size, 25, 'Expected 25 unique institutions in the supplied roster');
assert.equal(new Set(network.researchers.map(person => person.name.toLocaleLowerCase('pt-BR'))).size, network.researchers.length, 'Duplicate names in the public roster');
for (const person of network.researchers) {
  assert.ok(person.name.length > 3 && person.institution.length > 1 && /^[A-Z]{2}$/.test(person.state) && hubIds.includes(person.hub), `Invalid directory record for ${person.name}`);
  assert.deepEqual(Object.keys(person).sort(), ['hub', 'institution', 'name', 'state', ...(person.unit ? ['unit'] : [])], `Private fields must not be published for ${person.name}`);
}
assert.ok(!JSON.stringify(network).includes('mailto:') && !JSON.stringify(network).includes('@'), 'Do not publish the roster email addresses');
const news = JSON.parse(fs.readFileSync(path.join(root, 'content/news.json'), 'utf8'));
const rosterNames = new Set(network.researchers.map(person => person.name));
assert.equal(news.periodStart, '2025-05-01', 'Unexpected news cutoff');
assert.ok(news.items.length, 'No reviewed news records');
assert.equal(new Set(news.items.map(item => item.id)).size, news.items.length, 'Duplicate news IDs');
assert.equal(new Set(news.items.map(item => item.url)).size, news.items.length, 'Duplicate news URLs');
for (const item of news.items) {
  assert.ok(item.id && /^\d{4}-\d{2}-\d{2}$/.test(item.date) && item.date >= news.periodStart, `Invalid news date for ${item.id}`);
  assert.ok(item.source && new URL(item.url).protocol === 'https:', `Invalid news source for ${item.id}`);
  assert.ok(['awards', 'outreach', 'events', 'press', 'bulletin'].includes(item.category), `Invalid news category for ${item.id}`);
  assert.ok(item.people.length && item.people.every(name => rosterNames.has(name)), `Unknown news researcher for ${item.id}`);
  assert.ok(item.pt?.title && item.pt?.summary && item.en?.title && item.en?.summary, `Missing bilingual news copy for ${item.id}`);
}
assert.equal(openalex.schemaVersion, 1, 'Unknown OpenAlex cache schema version');
assert.equal(openalex.periodStart, '2025-05-01', 'Renewed INEO project cutoff must be documented');
assert.ok(Array.isArray(openalex.publications), 'OpenAlex cache must contain a publications array');
assert.equal(openalex.historicalTrend?.periodStart, '2000-01-01', 'Historical trend must begin in 2000');
assert.ok(Array.isArray(openalex.historicalTrend.years), 'Historical trend must have an annual series');
assert.ok(publicationsHtml.includes('id="publication-researcher"'), 'Researcher filter is missing');
assert.ok(publicationsHtml.includes('id="publication-load-more"'), 'Publication pagination is missing');
assert.ok(publicationsHtml.includes('data-i18n="catalogPeriod"'), 'Catalogue date range must be visible');
assert.ok(js.includes("renewedIneoStartDate = '2025-05-01'"), 'Browser must enforce the project-period cutoff');
assert.ok(publicationsHtml.includes('id="trend-chart"') && publicationsHtml.includes('data-trend-mode="cumulative"'), 'Interactive historical publication trend must exist');
assert.ok(!html.includes('id="trend-chart"') && !html.includes('id="publication-results"'), 'Detailed bibliography must not burden the homepage');
assert.ok(html.includes('id="inicio"') && html.includes('class="home-focus section-space"') && html.includes('id="rede"'), 'Homepage must retain the three primary areas');
const coordinators = vm.runInNewContext(`(${js.match(/const regionalCoordinators = (\{[\s\S]+?\});/)[1]})`);
assert.deepEqual(Object.keys(coordinators).sort(), [...hubIds].sort(), 'Every hub needs its coordinator list');
for (const [hub, names] of Object.entries(coordinators)) {
  assert.ok(names.length, `Missing coordinators for ${hub}`);
  for (const name of names) {
    assert.ok(network.researchers.some(person => person.name === name && person.hub === hub), `Coordinator ${name} is missing from the ${hub} roster`);
  }
}
const mapStates = new Set([...html.matchAll(/class="home-map-state" data-uf="([A-Z]{2})"/g)].map(match => match[1]));
assert.equal(mapStates.size, 27, 'Homepage map needs all 27 federal units');
for (const { name, state } of network.researchers) {
  assert.ok(mapStates.has(state), `No map shape for ${name}'s state: ${state}`);
}
assert.ok(html.includes('id="network-search"') && html.includes('id="network-hub-count"') && html.includes('id="network-detail"'), 'Searchable network directory is missing');
assert.ok(js.includes("{ id: 'prudente', pt: 'Presidente Prudente'") && js.includes('function loadNetwork('), 'Presidente Prudente and the live network directory must be present');
assert.ok(js.includes("historical?.periodStart === '2000-01-01'"), 'Historical cohort series must be validated before rendering');
assert.ok(htmlSources['historia.html'].includes('id="ineo-em-movimento"'), 'Historical INEO in Motion section is missing');
assert.ok(htmlSources['historia.html'].includes('https://www.youtube.com/watch?v=fW6gGqI6kvk'), 'Historical INEO institutional video must have its verified original URL');

const match = js.match(/const translations = ([\s\S]+?);\s+const stages =/);
assert.ok(match, 'Cannot locate translations');
const dictionary = vm.runInNewContext(`(${match[1]})`);

const allKeys = new Set(Object.values(htmlSources).flatMap(source => [
  ...source.matchAll(/data-i18n(?:-html|-placeholder|-aria|-alt|-svg)?="([^"]+)"/g)
].map(item => item[1])));

const pt = Object.keys(dictionary.pt).sort();
const en = Object.keys(dictionary.en).sort();
assert.deepEqual(pt, en, 'PT and EN translations must contain the same keys');
for (const key of allKeys) assert.ok(pt.includes(key), `Missing translation for ${key}`);

const labMatch = laboratoryJs.match(/const labTranslations = ([\s\S]+?);\s+const labDefaults =/);
assert.ok(labMatch, 'Cannot locate Virtual Laboratory translations');
const labDictionary = vm.runInNewContext(`(${labMatch[1]})`);
const labPt = Object.keys(labDictionary.pt).sort();
const labEn = Object.keys(labDictionary.en).sort();
assert.deepEqual(labPt, labEn, 'Virtual Laboratory PT/EN translation keys differ');
const labKeys = new Set([...htmlSources['laboratorio.html'].matchAll(/data-lab(?:-html|-aria)?="([^"]+)"/g)].map(item => item[1]));
for (const key of labKeys) assert.ok(labPt.includes(key), `Missing Virtual Laboratory translation for ${key}`);
assert.ok(html.includes('href="laboratorio.html"'), 'Virtual Laboratory should be reachable from the homepage');
assert.equal((html.match(/class="research-card home-focus-card research-card--/g) ?? []).length, 4, 'Homepage needs four concise research previews');
assert.equal((researchHtml.match(/<article class="research-card research-card--/g) ?? []).length, 4, 'Expected four full renewed INEO research areas');
assert.equal((researchHtml.match(/<figure class="research-visual research-visual--/g) ?? []).length, 4, 'Every research area needs its conceptual figure');
assert.equal((researchHtml.match(/<details class="research-more">/g) ?? []).length, 4, 'Every research area needs a scientific explanation');
assert.ok(researchHtml.includes('data-i18n="researchFigureNote"'), 'Schematic research figures need a visible disclaimer');
assert.ok(css.includes('.research-card.is-visible') && js.includes('researchObserver.observe(card)'), 'Research animations must be viewport-aware');
assert.ok(htmlSources['laboratorio.html'].includes('id="sensor-plot-point"'), 'Sensor response visualization missing');
assert.ok(htmlSources['laboratorio.html'].includes('id="lab-notebook-template"'), 'Guided student notebook template missing');
assert.ok(htmlSources['laboratorio.html'].includes('id="conjugacao"') && htmlSources['laboratorio.html'].includes('href="#conjugacao"'), 'Conjugation experiment must be discoverable in the Virtual Lab');
assert.ok(htmlSources['laboratorio.html'].includes('id="conj-svg"') && laboratoryJs.includes('function renderConjugationOrbitals('), 'Dynamic conjugated-chain orbital visualization missing');
assert.ok(laboratoryJs.includes("['conjugacao', 'conj']"), 'Fourth investigation must have a student notebook');
assert.ok(laboratoryJs.includes('function notebookReport(') && laboratoryJs.includes('function initLabNotebooks('), 'Student experiment notes/report workflow missing');
assert.ok(laboratoryJs.includes("node.querySelectorAll('textarea').forEach"), 'Student notebook needs a clear-notes action');
assert.ok(laboratoryCss.includes('.lab-mobile-feedback') && laboratoryCss.includes('order: -1'), 'Mobile-first control ordering and live responses missing');

const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(item => item[1]));

const historyMatch = historyJs.match(/const historyNarratives = ([\s\S]+?);\s+const historyReferences =/);
assert.ok(historyMatch, 'Cannot locate historical narratives');
const narratives = vm.runInNewContext(`(${historyMatch[1]})`);
assert.deepEqual(Object.keys(narratives.pt).sort(), Object.keys(narratives.en).sort(), 'Historical PT/EN sections must match');
for (const key of Object.keys(narratives.pt)) {
  assert.equal(narratives.pt[key].length, narratives.en[key].length, `Historical PT/EN paragraphs differ: ${key}`);
  assert.ok(narratives.pt[key].every(item => item.length > 90), `Unexpectedly short historical paragraph: ${key}`);
}
assert.equal((historyJs.match(/^  '.*\(\d{4}\).*',?$/gm) ?? []).length, 11, 'Expected 11 supplied historical references');
const milestoneMatch = historyJs.match(/const scientificMilestones = ([\s\S]+?);\s+let selectedMilestone =/);
assert.ok(milestoneMatch, 'Cannot locate scientific timeline milestones');
const milestones = vm.runInNewContext(`(${milestoneMatch[1]})`);
assert.equal(milestones.length, 13, 'Timeline must present 13 researched scientific milestones');
assert.ok(milestones.filter(item => Number(item.year) > 2000).length >= 5, 'Timeline needs multiple scientifically sourced developments after 2000');
assert.ok(milestones.every((item, index) => index === 0 || Number(item.year) >= Number(milestones[index - 1].year)), 'Timeline milestones must remain chronological');
for (const item of milestones) {
  assert.ok(/^https:\/\//.test(item.source), `Timeline source missing for ${item.year}`);
  assert.ok(['polymer', 'solar', 'oled', 'transistor', 'print', 'flex', 'bio'].includes(item.scene), `Timeline animation scene missing for ${item.year}`);
  assert.deepEqual(Object.keys(item.pt).sort(), Object.keys(item.en).sort(), `Timeline PT/EN fields differ for ${item.year}`);
  for (const lang of ['pt', 'en']) {
    for (const key of ['title', 'desc', 'why', 'impact', 'visual']) {
      assert.ok(typeof item[lang][key] === 'string' && item[lang][key].length > 10, `Missing ${lang} ${key} for milestone ${item.year}`);
    }
  }
}
assert.ok(htmlSources['historia.html'].includes('id="timeline-figure"') && htmlSources['historia.html'].includes('id="timeline-play"'), 'Interactive scientific timeline illustration or playback missing');
for (const [year, count] of [['2024', 68], ['2026', 399]]) {
  const filename = `galeria-${year}.html`;
  assert.ok(htmlSources['galeria.html'].includes(`href="${filename}"`), `The ${year} album must be linked from the main gallery`);
  const page = htmlSources[filename];
  assert.ok(page.includes(`data-album-year="${year}"`) && page.includes('id="album-grid"') && page.includes('id="album-load-more"'), `The standalone ${year} album must exist`);
  const album = JSON.parse(fs.readFileSync(path.join(root, 'content/gallery-albums', `${year}.json`), 'utf8'));
  assert.equal(album.schemaVersion, 2, 'Unknown gallery album schema');
  assert.equal(album.year, year, 'Unexpected album year');
  assert.equal(album.photos.length, count, `Unexpected photo count for ${year}`);
  assert.equal(new Set(album.photos.map(photo => photo.name)).size, count, `Duplicate filenames in the ${year} album`);
  if (year === '2026') {
    assert.ok(album.photos.every(photo => photo.name !== 'IMG_5298.webp'), 'The 2026 overview group photo must not be repeated in the album');
  }

  const buffers = album.packs.map(pack => {
    assert.ok(/^[\w.-]+\.pack$/.test(pack.file), 'Unsafe album pack filename');
    const fullPath = path.join(root, 'assets/gallery/album-packs', year, pack.file);
    const buffer = fs.readFileSync(fullPath);
    assert.equal(buffer.length, pack.bytes, `Incorrect album pack size ${pack.file}`);
    return buffer;
  });
  const offsets = buffers.map(() => 0);
  for (const photo of album.photos) {
    assert.ok(/^[\w.-]+\.webp$/i.test(photo.name) && !photo.name.includes('..'), 'Unsafe image filename in the album');
    assert.ok(Number.isInteger(photo.pack) && photo.pack >= 0 && photo.pack < buffers.length, 'Invalid image pack reference');
    const buffer = buffers[photo.pack];
    assert.equal(photo.offset, offsets[photo.pack], 'Album image ranges must be consecutive');
    assert.ok(Number.isInteger(photo.bytes) && photo.bytes > 10000 && photo.offset + photo.bytes <= buffer.length, 'Invalid image byte range');
    assert.equal(buffer.toString('ascii', photo.offset, photo.offset + 4), 'RIFF', 'Photo payload needs a valid WebP container');
    assert.equal(buffer.toString('ascii', photo.offset + 8, photo.offset + 12), 'WEBP', 'Photo payload needs a valid WebP signature');
    offsets[photo.pack] += photo.bytes;
  }
  assert.deepEqual(offsets, buffers.map(buffer => buffer.length), 'All pack bytes must be indexed');
}
assert.ok(historyJs.includes('stopTimelinePlayback()') && historyJs.includes("['ArrowRight', 'ArrowLeft', 'Home', 'End']"), 'Timeline playback and keyboard navigation must remain available');
assert.ok(subpageCss.includes('.timeline-scene-bio') && subpageCss.includes('prefers-reduced-motion'), 'Scientific timeline scenes must support reduced motion');

const galleryMatch = galleryJs.match(/const galleryPhotos = ([\s\S]+?);/);
assert.ok(galleryMatch, 'Cannot locate gallery data');
const galleryPhotos = vm.runInNewContext(`(${galleryMatch[1]})`);
assert.equal(galleryPhotos.length, 12, 'Main gallery should stay concise after adding the annual album');
assert.equal(new Set(galleryPhotos.map(photo => photo.src)).size, galleryPhotos.length, 'Gallery photos must not be duplicated');
assert.ok(galleryPhotos.every(photo => photo.src.startsWith('assets/gallery/') && fs.existsSync(path.join(root, photo.src))), 'Gallery photos must be bundled locally');
assert.ok(galleryPhotos.every(photo => fs.statSync(path.join(root, photo.src)).size > 10000), 'Gallery photo files must not be empty');
assert.ok(galleryPhotos.every(photo => ['recent', 'annual2024', 'workshop', 'archive'].includes(photo.group) && photo.pt?.length > 10 && photo.en?.length > 10), 'Every gallery photo needs a known section and bilingual caption');
for (const [group, expected] of [['recent', 3], ['annual2024', 1], ['workshop', 2], ['archive', 6]]) {
  assert.equal(galleryPhotos.filter(photo => photo.group === group).length, expected, `Unexpected gallery count in ${group}`);
}
assert.equal(galleryPhotos.filter(photo => photo.src.startsWith('assets/gallery/encontro-ineo-2026-')).length, 3, 'Only three nonduplicated 2026 photographs must be included');
for (let index = 1; index <= 6; index += 1) {
  assert.ok(fs.existsSync(path.join(root, `assets/gallery/workshop-ineo-2023-0${index}.webp`)), 'Previously restored Workshop INEO 2023 photos must remain archived');
}
for (const src of ['encontro-immp-2002.jpg', 'workshop-ineo-2010.jpg', 'encontro-ineo-2023-grupo.webp', 'encontro-ineo-2024-grupo.webp']) {
  assert.ok(galleryPhotos.some(photo => photo.src === `assets/gallery/${src}`), `Missing new historical or annual meeting photo ${src}`);
}
assert.ok(htmlSources['galeria.html'].includes('id="gallery-recent-grid"'), 'The recent meeting gallery must be present');
assert.ok(htmlSources['galeria.html'].includes('id="gallery-2024-grid"'), 'The 2024 meeting gallery must be present');
assert.ok(htmlSources['galeria.html'].includes('id="gallery-workshop-grid"'), 'The 2023 workshop gallery must be present');
assert.ok(galleryJs.includes('Encontro INEO 2026') && galleryJs.includes('INEO Meeting 2026'), 'Both gallery languages need meeting captions');
assert.ok(galleryJs.includes('Workshop INEO 2023') && galleryJs.includes('INEO Workshop 2023'), 'Workshop captions must be bilingual');
assert.ok(htmlSources['galeria.html'].includes('href="galeria-2023.html"'), 'The complete 2023 album must be linked from the main gallery');
assert.ok(htmlSources['galeria-2023.html'].includes('data-album-year="2023"') && htmlSources['galeria-2023.html'].includes('id="album-grid"'), 'The standalone 2023 album must exist');
assert.ok(htmlSources['galeria-2023.html'].includes('id="album-load-more"') && albumJs.includes('batchSize = 30'), 'The large album needs incremental loading');
const album2023 = JSON.parse(fs.readFileSync(path.join(root, 'content/gallery-albums/2023.json'), 'utf8'));
assert.equal(album2023.schemaVersion, 2, 'Unknown gallery album schema');
assert.equal(album2023.year, '2023', 'Unexpected album year');
assert.equal(album2023.photos.length, 302, 'The 2023 ZIP contains 302 photos');
assert.equal(album2023.packs.length, 19, 'The 2023 gallery should have 19 on-demand packs');
assert.equal(new Set(album2023.photos.map(photo => photo.name)).size, album2023.photos.length, 'Duplicate filenames in the 2023 album');
const packBytes = album2023.packs.map(pack => {
  assert.ok(/^[\w.-]+\.pack$/.test(pack.file), 'Unsafe album pack filename');
  const fullPath = path.join(root, 'assets/gallery/album-packs/2023', pack.file);
  assert.ok(fs.existsSync(fullPath), `Missing album pack ${pack.file}`);
  assert.equal(fs.statSync(fullPath).size, pack.bytes, `Incorrect album pack size ${pack.file}`);
  return fs.readFileSync(fullPath);
});
for (const photo of album2023.photos) {
  assert.ok(/^[\w.-]+\.webp$/i.test(photo.name) && !photo.name.includes('..'), 'Unsafe image filename in the album');
  assert.ok(Number.isInteger(photo.pack) && photo.pack >= 0 && photo.pack < album2023.packs.length, 'Invalid image pack reference');
  assert.ok(Number.isInteger(photo.offset) && Number.isInteger(photo.bytes) && photo.bytes > 10000, 'Invalid image byte range');
  const buffer = packBytes[photo.pack];
  assert.ok(photo.offset >= 0 && photo.offset + photo.bytes <= buffer.byteLength, 'Album image extends outside its pack');
  assert.equal(buffer.toString('ascii', photo.offset, photo.offset + 4), 'RIFF', 'Photo payload needs a valid WebP container');
  assert.equal(buffer.toString('ascii', photo.offset + 8, photo.offset + 12), 'WEBP', 'Photo payload needs a valid WebP signature');
}
assert.ok(historyJs.includes("'assets/gallery/research-network-group.jpg'"), 'History photograph must be bundled locally');

for (const item of publications.publications) {
  assert.equal(typeof item.verified, 'boolean', 'Every publication needs a verified flag');
  assert.equal(typeof item.title, 'string', 'Every publication needs a title');
  assert.ok(Number.isInteger(item.year), 'Every publication needs an integer year');
}

assert.ok(publicationsHtml.includes('href="teses.html"'), 'Theses page must be reachable from Publications');
const theses = JSON.parse(fs.readFileSync(path.join(root, 'content/theses.json'), 'utf8')).records;
const thesisUrls = new Set();
const thesisIdentities = new Set();
for (const record of theses) {
  assert.ok(isEligibleDefense(record.defenseDate), `Invalid or out-of-period defense: ${record.title}`);
  assert.ok([record.title, record.author, record.institution].every(value => typeof value === 'string' && value.trim()));
  assert.ok(record.program === undefined || (typeof record.program === 'string' && record.program.trim()));
  assert.ok(degreeLevels.includes(record.level), `Unknown degree level: ${record.title}`);
  const url = new URL(record.url);
  const canonicalUrl = url.origin + url.pathname.replace(/\/$/u, '');
  assert.equal(url.protocol, 'https:');
  assert.ok(!thesisUrls.has(canonicalUrl), `Duplicate thesis URL: ${record.url}`);
  thesisUrls.add(canonicalUrl);
  const identity = [record.title, record.author].join('|').normalize('NFKC').toLocaleLowerCase('pt-BR');
  assert.ok(!thesisIdentities.has(identity), `Duplicate thesis: ${record.title}`);
  thesisIdentities.add(identity);
  assert.ok(Array.isArray(record.links) && record.links.length, `Missing network links: ${record.title}`);
  const links = new Set();
  for (const link of record.links) {
    assert.ok(rosterNames.has(link.name) && researcherRoles.includes(link.role), `Unrecognized network link: ${link.name} (${link.role})`);
    assert.ok(link.displayName === undefined || (typeof link.displayName === 'string' && link.displayName.trim()));
    const key = `${link.name}|${link.role}`;
    assert.ok(!links.has(key), `Duplicate researcher role: ${key}`);
    links.add(key);
  }
}
assert.deepEqual(filterTheses(theses), theses, 'Theses must be sorted by defense date, newest first');

const thesisSample = {
  title: 'Título com acento e "aspas"', author: 'Érica', level: 'masters', institution: 'Instituição',
  links: [{ name: 'Pesquisador A', role: 'advisor' }, { name: 'Pesquisador B', role: 'coadvisor' }],
  url: 'https://example.org/thesis',
};
const thesisBoundary = [
  { ...thesisSample, defenseDate: '2025-04-30' },
  { ...thesisSample, defenseDate: '2025-05-01' },
  { ...thesisSample, defenseDate: '2025-05-02', level: 'doctorate' },
  { ...thesisSample, defenseDate: '2025-06-31' },
];
assert.deepEqual(filterTheses(thesisBoundary), [thesisBoundary[2], thesisBoundary[1]], 'The cutoff is inclusive and requires a valid defense date');
const cutoffResults = filterTheses(thesisBoundary, { search: 'erica', level: 'masters', researcher: 'Pesquisador B' });
assert.deepEqual(cutoffResults, [thesisBoundary[1]]);
const filteredThesisCsv = thesesCsv(cutoffResults);
assert.ok(filteredThesisCsv.startsWith('\uFEFF'));
assert.equal(filteredThesisCsv.split('\r\n').length, 3);
assert.ok(filteredThesisCsv.includes('"Título com acento e ""aspas"""') && filteredThesisCsv.includes('"2025-05-01"'));
assert.ok(filteredThesisCsv.includes('Pesquisador A (Orientação) | Pesquisador B (Coorientação)'));
assert.ok(filteredThesisCsv.includes(thesisSample.url));

console.log(`INEO validation passed: ${htmlFiles.length} pages, ${pt.length} bilingual strings, ${ids.size} homepage IDs, ${galleryPhotos.length} gallery photographs, ${network.researchers.length} network members in ${hubIds.length} hubs, ${researchers.researchers.length} OpenAlex ORCID profiles and ${researchers.pendingOrcids.length} pending, ${publications.publications.length} curated publications and ${theses.length} verified theses and dissertations.`);
