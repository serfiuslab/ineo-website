import { filterNews, newsCsv } from './noticias-dados.js?v=20261204-noticias-oficial';

const form = document.getElementById('news-filters');
const status = document.getElementById('news-status');
const results = document.getElementById('news-results');
const exportButton = document.getElementById('news-export');
const fields = ['q', 'hub', 'year', 'category', 'from', 'to'];
const labels = {
  pt: {
    all: 'Todos', awards: 'Premiações e homenagens', outreach: 'Extensão e divulgação',
    events: 'Eventos', press: 'Reportagens', bulletin: 'Boletins institucionais', empty: 'Nenhuma notícia encontrada para esses filtros.',
    singular: 'notícia encontrada', plural: 'notícias encontradas', loading: 'Carregando notícias…',
    error: 'Não foi possível carregar a seleção de notícias.', source: 'Ler na fonte'
  },
  en: {
    all: 'All', awards: 'Awards and honors', outreach: 'Outreach', events: 'Events',
    press: 'Press coverage', bulletin: 'Institutional newsletters', empty: 'No news matches these filters.',
    singular: 'story found', plural: 'stories found', loading: 'Loading news…',
    error: 'The news selection could not be loaded.', source: 'Read at source'
  }
};
const query = new URLSearchParams(location.search);
const aliases = new Map([
  ['Frank nelson crespilho', 'Frank Nelson Crespilho'],
  ['Paulo Miranda', 'Paulo Barbeitas Miranda'],
  ['YvoneYvonne Primerano Mascarenhas', 'Yvonne Primerano Mascarenhas']
]);
let selected = [];
let items;
let failed = false;

const language = () => document.documentElement.lang === 'en' ? 'en' : 'pt';
const copy = () => labels[language()];
const hubLabel = id => regionNames.find(hub => hub.id === id)?.[language()] ?? id;
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function setupOptions() {
  const years = [...new Set(items.map(item => item.date.slice(0, 4)))].sort().reverse();
  const categories = [...new Set(items.map(item => item.category))];
  for (const [name, options] of Object.entries({
    hub: regionNames.map(hub => [hub.id, hubLabel(hub.id)]),
    year: years.map(year => [year, year]),
    category: categories.map(key => [key, copy()[key]])
  })) {
    const select = form.elements[name];
    const value = select.value || query.get(name) || '';
    select.replaceChildren(new Option(copy().all, ''), ...options.map(([id, label]) => new Option(label, id)));
    select.value = options.some(([id]) => id === value) ? value : '';
  }
}
function card(item, dateFormat) {
  const listItem = element('li');
  const article = element('article', null, 'news-story');
  const date = element('time', dateFormat.format(new Date(item.date + 'T00:00:00Z')));
  date.dateTime = item.date;
  const meta = element('div', null, 'news-meta');
  meta.append(date, element('span', copy()[item.category], 'news-category'));
  const heading = element('h2', item[language()].title);
  const summary = element('p', item[language()].summary, 'news-summary');
  const people = element('ul', null, 'news-people');
  for (const person of item.people) {
    const member = element('li');
    member.append(element('strong', person.name), element('span', person.institution + ' · ' + hubLabel(person.hub)));
    people.append(member);
  }
  const original = element('a', null, 'text-link');
  original.textContent = copy().source + ' · ' + item.source;
  original.href = item.url;
  article.append(meta, heading, summary, people, original);
  listItem.append(article);
  return listItem;
}
function render() {
  if (!items) {
    status.textContent = failed ? copy().error : copy().loading;
    return;
  }
  const filters = Object.fromEntries(fields.map(key => [key, form.elements[key].value.trim()]));
  selected = filterNews(items, filters);
  const dateFormat = new Intl.DateTimeFormat(language() === 'pt' ? 'pt-BR' : 'en', { dateStyle:'medium', timeZone:'UTC' });
  results.replaceChildren(...selected.map(item => card(item, dateFormat)));
  status.textContent = selected.length
    ? selected.length + ' ' + (selected.length === 1 ? copy().singular : copy().plural)
    : copy().empty;
  exportButton.disabled = !selected.length;
  const params = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
  history.replaceState(null, '', location.pathname + (params.size ? '?' + params : '') + location.hash);
}
async function read(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}
async function init() {
  render();
  try {
    const [news, directory] = await Promise.all([read('content/news.json'), read('content/network.json')]);
    const roster = new Map(directory.researchers.map(person => [person.name, person]));
    items = news.items.filter(item => item.date >= news.periodStart).map(item => ({
      ...item,
      people: item.people.map(name => {
        const person = roster.get(name);
        if (!person) throw new Error('News researcher missing from directory: ' + name);
        return {...person, name: aliases.get(name) ?? name};
      })
    })).sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
    for (const name of ['q', 'from', 'to']) form.elements[name].value = query.get(name) ?? '';
    setupOptions();
    render();
  } catch (error) {
    console.error(error);
    items = undefined;
    failed = true;
    render();
  }
}
form.addEventListener('submit', event => { event.preventDefault(); render(); });
form.addEventListener('input', event => { if (event.target.name === 'q') render(); });
form.addEventListener('change', event => { if (event.target.name !== 'q') render(); });
form.addEventListener('reset', event => {
  event.preventDefault();
  for (const key of fields) form.elements[key].value = '';
  render();
});
exportButton.addEventListener('click', () => {
  const csv = newsCsv(selected, language(), key => copy()[key], hubLabel);
  const url = URL.createObjectURL(new Blob([csv], { type:'text/csv;charset=utf-8' }));
  const link = element('a');
  link.href = url;
  link.download = 'ineo-noticias.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
window.addEventListener('ineo:language', () => {
  if (items) {
    // Language changes preserve the current form, including cleared URL filters.
    for (const key of fields) query.delete(key);
    setupOptions();
  }
  render();
});
init();
