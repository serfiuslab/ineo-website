const clean = value => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

export function filterNews(items, { q = '', hub = '', year = '', category = '', from = '', to = '' } = {}) {
  const terms = clean(q).split(/\s+/).filter(Boolean);
  return items.filter(item =>
    (!from || item.date >= from) && (!to || item.date <= to) &&
    (!year || item.date.slice(0, 4) === year) &&
    (!category || item.category === category) &&
    item.people.some(person => (!hub || person.hub === hub) &&
      terms.every(term => clean(person.name).includes(term))));
}

export function newsCsv(items, language, categoryLabel, hubLabel) {
  const header = language === 'pt'
    ? ['Título', 'Pesquisadores', 'Resumo', 'Link', 'Data', 'Categoria', 'Polos', 'Instituições', 'Fonte']
    : ['Title', 'Researchers', 'Summary', 'Link', 'Date', 'Category', 'Hubs', 'Institutions', 'Source'];
  const unique = values => [...new Set(values)].join(' | ');
  const cell = value => {
    const raw = String(value ?? '');
    const safe = /^\s*[=+@-]|^[\t\r]/.test(raw) ? "'" + raw : raw;
    return '"' + safe.replaceAll('"', '""') + '"';
  };
  const rows = items.map(item => [
    item[language].title, unique(item.people.map(person => person.name)), item[language].summary, item.url,
    item.date, categoryLabel(item.category), unique(item.people.map(person => hubLabel(person.hub))),
    unique(item.people.map(person => person.institution)), item.source
  ]);
  return '\uFEFF' + [header, ...rows].map(row => row.map(cell).join(',')).join('\r\n') + '\r\n';
}
