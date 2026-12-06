export const defenseCutoff = '2025-05-01';
export const degreeLevels = ['doctorate', 'masters'];
export const researcherRoles = ['author', 'advisor', 'coadvisor'];

export function isEligibleDefense(date) {
  return typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)
    && date >= defenseCutoff && Number.isFinite(Date.parse(date))
    && new Date(date).toISOString().slice(0, 10) === date;
}

const normalizeSearch = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function filterTheses(records, { search = '', level = '', researcher = '' } = {}) {
  const terms = normalizeSearch(search).trim().split(/\s+/u).filter(Boolean);
  return records.filter(record => {
    if (!isEligibleDefense(record.defenseDate) || (level && record.level !== level)) return false;
    if (researcher && !record.links.some(link => link.name === researcher)) return false;
    const names = record.links.flatMap(link => [link.name, link.displayName]);
    const text = normalizeSearch([record.title, record.author, record.institution, record.program, ...names].join(' '));
    return terms.every(term => text.includes(term));
  }).sort((a, b) => b.defenseDate.localeCompare(a.defenseDate) || a.title.localeCompare(b.title, 'pt-BR'));
}

const copy = {
  'pt-BR': {
    title: 'Título', author: 'Autor', degree: 'Nível', defense: 'Data da defesa', institution: 'Instituição',
    program: 'Programa de pós-graduação', researchers: 'Vínculos com pesquisadores do INEO', url: 'Link oficial',
    doctorate: 'Doutorado', masters: 'Mestrado', roles: { author: 'Autoria', advisor: 'Orientação', coadvisor: 'Coorientação' },
    open: 'Ver registro oficial', error: 'Não foi possível carregar o catálogo. Recarregue a página para tentar novamente.',
    total: count => count === 1 ? '1 trabalho encontrado' : `${count} trabalhos encontrados`,
  },
  en: {
    title: 'Title', author: 'Author', degree: 'Degree level', defense: 'Defense date', institution: 'Institution',
    program: 'Graduate program', researchers: 'Links to INEO researchers', url: 'Official record URL',
    doctorate: 'Doctorate', masters: 'Master’s', roles: { author: 'Author', advisor: 'Advisor', coadvisor: 'Co-advisor' },
    open: 'View official record', error: 'The catalog could not be loaded. Reload the page to try again.',
    total: count => count === 1 ? '1 work found' : `${count} works found`,
  },
};

function describeLink(link, labels) {
  return `${link.displayName ?? link.name} (${labels.roles[link.role]})`;
}

export function thesesCsv(records, language = 'pt-BR') {
  const labels = copy[language];
  const header = ['title', 'author', 'degree', 'defense', 'institution', 'program', 'researchers', 'url'].map(key => labels[key]);
  const rows = records.map(record => [
    record.title, record.author, labels[record.level], record.defenseDate, record.institution, record.program ?? '',
    record.links.map(link => describeLink(link, labels)).join(' | '), record.url,
  ]);
  const cell = value => {
    const safe = /^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/u.test(value) ? `'${value}` : value;
    return `"${safe.replaceAll('"', '""')}"`;
  };
  return `\uFEFF${[header, ...rows].map(row => row.map(cell).join(',')).join('\r\n')}\r\n`;
}

function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderRecord(record, labels, dates) {
  const article = element('article');
  article.className = 'publication-item thesis-record';

  const time = element('time', dates.format(new Date(record.defenseDate)));
  time.dateTime = record.defenseDate;

  const people = element('ul');
  for (const link of record.links) people.append(element('li', describeLink(link, labels)));

  const details = element('dl');
  const fields = [
    [labels.author, record.author], [labels.degree, labels[record.level]],
    [labels.defense, time], [labels.institution, record.institution],
    [labels.program, record.program], [labels.researchers, people],
  ];
  for (const [label, value] of fields) {
    if (!value) continue;
    const field = element('div');
    const definition = element('dd');
    definition.append(value);
    field.append(element('dt', label), definition);
    details.append(field);
  }

  const officialRecord = element('a', labels.open);
  officialRecord.href = record.url;
  officialRecord.target = '_blank';
  officialRecord.rel = 'noopener noreferrer';
  officialRecord.setAttribute('aria-label', `${labels.open} · ${record.title}`);
  article.append(element('h2', record.title), details, officialRecord);
  return article;
}

async function initTheses() {
  const search = document.querySelector('#theses-search');
  const level = document.querySelector('#theses-level');
  const researcher = document.querySelector('#theses-researcher');
  const status = document.querySelector('#theses-status');
  const results = document.querySelector('#theses-results');
  const exportButton = document.querySelector('#theses-export');
  const language = () => document.documentElement.lang === 'en' ? 'en' : 'pt-BR';
  let records = [];
  let shown = [];

  function render() {
    const locale = language();
    const labels = copy[locale];
    const dates = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    shown = filterTheses(records, { search: search.value, level: level.value, researcher: researcher.value });
    results.replaceChildren(...shown.map(record => renderRecord(record, labels, dates)));
    status.textContent = labels.total(shown.length);
    exportButton.disabled = !shown.length;
  }

  try {
    const response = await fetch('content/theses.json');
    if (!response.ok) throw new Error(`Theses HTTP ${response.status}`);
    records = filterTheses((await response.json()).records);
  } catch {
    const showError = () => { status.textContent = copy[language()].error; };
    showError();
    window.addEventListener('ineo:language', showError);
    return;
  }

  const names = new Map(records.flatMap(record => record.links.map(link => [link.name, link.displayName ?? link.name])));
  for (const [value, name] of [...names].sort((a, b) => a[1].localeCompare(b[1], 'pt-BR'))) {
    researcher.add(new Option(name, value));
  }

  search.addEventListener('input', render);
  level.addEventListener('change', render);
  researcher.addEventListener('change', render);
  window.addEventListener('ineo:language', render);
  exportButton.addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([thesesCsv(shown, language())], { type: 'text/csv;charset=utf-8' }));
    const link = element('a');
    link.href = url;
    link.download = 'ineo-teses-e-dissertacoes.csv';
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  render();
}

if (typeof document !== 'undefined') initTheses();
