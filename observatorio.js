import { counts, filteredWorks } from './observatorio-dados.js';
import { languages } from './observatorio-textos.js';

const $ = selector => document.querySelector(selector);
const form = $('#intel-filters');
const params = new URLSearchParams(location.search);
const keys = ['from','to','person','institution','hub','topic','oa'];
const filters = Object.fromEntries(keys.map(key => [key,params.get(key) ?? '']));
const selectKeys = ['hub','institution','person'];
const palette = ['#0958a4','#00755b','#ac3e00','#663999','#a21d56','#346d89','#77600b','#394f74'];
let lang = document.documentElement.lang === 'en' ? 'en' : 'pt';
let data, people, hubs, lookup, filtered;
const tr = key => languages[lang][key] ?? key;
const fmt = n => new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en').format(n);
const percent = value => new Intl.NumberFormat(lang,{style:'percent',maximumFractionDigits:1}).format(value);

function el(tag,text,cls) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function svg(tag, attrs) {
  const node = document.createElementNS('http://www.w3.org/2000/svg',tag);
  for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
  return node;
}
function button(text,callback) {
  const node = el('button',text);
  node.type = 'button';
  node.addEventListener('click',callback);
  return node;
}
function link(text,href) {
  const node = el('a',text);
  node.href = href;
  return node;
}
function table(headers,rows) {
  const outer = el('div',null,'intel-scroll');
  const grid = el('table');
  const header = el('tr');
  for (const item of headers) {
    const th = el('th',item);
    th.scope = 'col';
    header.append(th);
  }
  grid.createTHead().append(header);
  const body = grid.createTBody();
  for (const row of rows) {
    const line = body.insertRow();
    for (const value of row) line.insertCell().append(value instanceof Node ? value : document.createTextNode(String(value)));
  }
  outer.append(grid);
  return outer;
}
function options(select, entries, value, defaultLabel = tr('all')) {
  select.replaceChildren(new Option(defaultLabel,''));
  for (const [id,label] of entries) select.append(new Option(label,id));
  select.value = [...select.options].some(option=>option.value===value) ? value : '';
}
const hubNames = {
 campinas:['Campinas','Campinas'], north:['Norte, Nordeste e Centro-Oeste','North, Northeast & Central-West'],
 parana:['Paraná','Paraná'], prudente:['Presidente Prudente','Presidente Prudente'], 'rio-minas':['Rio-Minas','Rio-Minas'],
 'sao-carlos':['São Carlos','São Carlos'], 'santa-catarina':['Santa Catarina','Santa Catarina'], 'sao-paulo':['São Paulo','São Paulo']
};
const hubLabel = id => hubNames[id]?.[lang === 'pt' ? 0 : 1] ?? id;
const countryLabel = id => {
  try { return new Intl.DisplayNames([lang],{type:'region'}).of(id) ?? id; }
  catch { return id; }
};
function translate() {
  document.querySelectorAll('[data-intel]').forEach(node=>node.textContent=tr(node.dataset.intel));
  document.querySelectorAll('[data-intel-aria]').forEach(node=>node.setAttribute('aria-label',tr(node.dataset.intelAria)));
  document.querySelectorAll('[data-intel-placeholder]').forEach(node=>node.placeholder=tr(node.dataset.intelPlaceholder));
}
function setupFilters() {
  const years = [...new Set(data.historical.years.map(item=>item.year).concat(data.works.map(work=>work.year)))].sort((a,b)=>a-b);
  const all = values=>[...new Set(values)].sort((a,b)=>a.localeCompare(b,lang)).map(value=>[value,value]);
  const models = {
    from:years.map(year=>[year,year]),to:years.map(year=>[year,year]),
    person:people.map(person=>[person.id,person.name]),institution:all(people.map(person=>person.institution)),
    hub:hubs.map(hub=>[hub,hubLabel(hub)]),topic:all(data.works.flatMap(work=>work.topics)),
    oa:['any-open',...new Set(data.works.map(work=>work.extra?.status ?? work.oa ?? 'unknown'))].map(value=>[value,tr(value)])
  };
  for (const key of keys) {
    options(form.elements[key],models[key],filters[key]);
    filters[key]=form.elements[key].value;
  }
}
function updateUrl() {
  const {from,to,person,hub,institution,topic,oa}=filters;
  const global=new URLSearchParams();
  for(const [key,value] of Object.entries({from,to,researcher:person,hub,affiliation:institution,topic,oa:oa==='any-open'?'open':oa})) {
    if(value) global.set(key,value);
  }
  $('#intel-global-link').href='ineo-global.html'+(global.size?'?'+global:'');
  const state = new URLSearchParams();
  for (const [key,value] of Object.entries(filters)) {
    if (value) state.set(key,value);
  }
  history.replaceState(null,'',location.pathname+(state.size?'?'+state:'')+location.hash);
}
function currentPeople() {
  return people.filter(person=>selectKeys.every(key=>!filters[key] || (key==='person'?person.id:person[key])===filters[key]));
}
function setFilter(key,value) {
  filters[key]=value;
  form.elements[key].value=value;
  render();
}
function chart(title,rows,{names=String,action,series,note,headers}={}) {
  const section=el('section',null,'intel-chart');
  section.append(el('h3',tr(title)));
  if (note) section.append(el('p',note));
  if (!rows.length) { section.append(el('p',tr('empty'))); return section; }
  if (series) {
    const canvas=svg('svg',{viewBox:'0 0 360 130','aria-hidden':'true'});
    const amount=Math.max(1,...rows.flatMap(row=>row.slice(1)));
    canvas.append(svg('line',{x1:20,y1:105,x2:340,y2:105,stroke:'#91adc3'}));
    const x=i=>25+i*310/Math.max(1,rows.length-1);
    for (let j=1;j<rows[0].length;j++) {
      const y=value=>103-value*86/amount;
      const color=palette[j-1];
      canvas.append(svg('polyline',{points:rows.map((row,i)=>x(i)+','+y(row[j])).join(' '),fill:'none',stroke:color,'stroke-width':2.6}));
      rows.forEach((row,i)=>{
        const dot=svg('circle',{cx:x(i),cy:y(row[j]),r:rows.length>12?2:4,fill:color});
        const title=svg('title',{});
        title.textContent=row[0]+': '+fmt(row[j]);
        dot.append(title); canvas.append(dot);
      });
    }
    for (const i of new Set([0,rows.length-1])) {
      const text=svg('text',{x:x(i),y:123,'text-anchor':i?'end':'start'});
      text.textContent=rows[i][0];canvas.append(text);
    }
    section.append(canvas);
    if (headers?.length>2) {
      const legend=el('div',null,'intel-legend');
      headers.slice(1).forEach((name,i)=>{
        const label=el('span');
        const swatch=el('i');
        swatch.style.background=palette[i];
        label.append(swatch,document.createTextNode(name));
        legend.append(label);
      });
      section.append(legend);
    }
  } else {
    const max=rows[0][1];
    for (const [key,value] of rows.slice(0,7)) {
      const row=el('div',null,'intel-bar');
      const track=el('span',null,'intel-track');
      const bar=el('i');
      bar.style.width=(max?100*value/max:0)+'%';
      track.append(bar); track.setAttribute('aria-hidden','true');
      row.append(action?button(names(key),()=>action(key)):el('span',names(key)),el('strong',fmt(value)),track);
      section.append(row);
    }
  }
  const details=el('details');
  details.append(el('summary',tr('table')),table(headers??[tr('label'),tr('value')],rows.map(([key,...values])=>[action?button(names(key),()=>action(key)):names(key),...values.map(fmt)])));
  section.append(details);
  return section;
}
function observatory(scoped) {
  const selectedIds=new Set(scoped.map(person=>person.id));
  const metadata = filtered.filter(work=>work.extra);
  const verifiedOA=filtered.filter(work=>work.oa!==null);
  const cited=metadata.filter(work=>Number.isInteger(work.extra.citations));
  const countryWorks=metadata.filter(work=>work.extra.countries.length);
  const unique = values=>new Set(values).size;
  const date=new Intl.DateTimeFormat(lang,{dateStyle:'medium',timeZone:'UTC'}).format(new Date(data.generatedAt));
  const metrics=[
    ['cohort',fmt(scoped.length)],['coverage',fmt(scoped.filter(person=>person.orcid).length)+' / '+fmt(scoped.length)],
    ['institutes',fmt(unique(scoped.map(person=>person.institution)))],['hubs',fmt(unique(scoped.map(person=>person.hub)))],
    ['works',fmt(filtered.length)],['countries',countryWorks.length?fmt(unique(countryWorks.flatMap(work=>work.extra.countries))):tr('unavailable')],
    ['oa',verifiedOA.length?percent(verifiedOA.filter(work=>work.oa==='open').length/verifiedOA.length):tr('unavailable')],
    ['citations',cited.length?fmt(cited.reduce((total,work)=>total+work.extra.citations,0)):tr('unavailable')],['updated',date]
  ];
  $('#intel-metrics').replaceChildren(...metrics.map(([key,value])=>{
    const row=el('div');
    row.append(el('dt',tr(key)),el('dd',value));
    return row;
  }));
  const yearRows = (works, select) => {
    const groups=Map.groupBy(works,work=>work.year);
    const years=[...new Set(data.works.map(work=>work.year))].sort((a,b)=>a-b);
    return years.filter(year=>(!filters.from||year>=Number(filters.from))&&(!filters.to||year<=Number(filters.to)))
      .map(year=>[year,...select(groups.get(year)??[])]);
  };
  const attributed = key => counts(filtered,work=>work.authors.filter(id=>selectedIds.has(id)).map(id=>lookup.get(id)[key]));
  const topics=counts(filtered,work=>work.topics);
  const trendTopics=topics.slice(0,5).map(([topic])=>topic);
  const historical=data.historical.years.filter(item=>(!filters.from||item.year>=Number(filters.from))&&(!filters.to||item.year<=Number(filters.to))).map(item=>[item.year,item.count]);
  const charts=[
    chart('historical',historical,{series:true,note:tr('historicalNote'),headers:[tr('year'),tr('works')]}),
    chart('detailed',yearRows(filtered,works=>[works.length]),{series:true,headers:[tr('year'),tr('works')]}),
    chart('byHub',attributed('hub'),{names:hubLabel,action:key=>setFilter('hub',key)}),
    chart('byInstitute',attributed('institution'),{action:key=>setFilter('institution',key)}),
    chart('byJournal',counts(filtered,work=>[work.journal])),
    chart('oaTrend',yearRows(filtered,works=>[works.length,works.filter(work=>work.oa==='open').length]),{series:true,headers:[tr('year'),tr('works'),tr('open')]}),
    chart('geo',counts(countryWorks.filter(work=>work.extra.countries.length>1),work=>work.extra.countries),{names:countryLabel}),
    chart('topics',topics,{action:key=>setFilter('topic',key)}),
    chart('topicTrend',trendTopics.length?yearRows(filtered,works=>trendTopics.map(topic=>works.filter(work=>work.topics.includes(topic)).length)):[],{series:true,note:tr('topicDefault'),headers:[tr('year'),...trendTopics]})
  ];
  $('#intel-charts').replaceChildren(...charts);
  $('#intel-status').textContent=fmt(filtered.length)+' '+tr('status')+' · '+tr('partial')+' '+fmt(metadata.length)+'/'+fmt(filtered.length)+' (OpenAlex)';
  $('#intel-source').textContent='OpenAlex · '+date+' · '+fmt(data.curatedCount)+' '+tr('curated')+(data.enrichedAt?' · '+tr('updated')+' (OpenAlex): '+new Date(data.enrichedAt).toISOString().slice(0,10):'');
}

function exportCsv() {
  const escape = value => {
    const raw=String(value??'');
    const safe=/^[=+\-@\t\r]/.test(raw)?"'"+raw:raw;
    return '"'+safe.replaceAll('"','""')+'"';
  };
  const basis=tr('method1')+' '+tr('method2');
  const header=[tr('work'),tr('year'),tr('journal'),'DOI','OpenAlex',tr('oa'),tr('topic'),'ORCID',tr('citations'),tr('countries'),'Source','Period start','Snapshot','Methodology','Filters'];
  const rows=filtered.map(work=>[work.title,work.year,work.journal,work.doi,work.id,work.extra?.status??work.oa,work.topics.join(' | '),work.authors.join(' | '),work.extra?.citations,work.extra?.countries.join(' | '),data.source,data.periodStart,data.generatedAt,basis,JSON.stringify(filters)]);
  const csv=[header,...rows].map(row=>row.map(escape).join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
  const download=link(tr('csv'),url);
  download.download='ineo-openalex.csv';
  download.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function render() {
  filtered=filteredWorks(data.works,people,filters);
  observatory(currentPeople());
  $('#intel-export').disabled=!filtered.length;
  updateUrl();
}
window.addEventListener('ineo:language',event=>{
  lang=event.detail.lang;translate();
  if(data){setupFilters();render();}
});
async function read(file) {
  const response=await fetch(file);
  if(!response.ok) throw Error('HTTP '+response.status);
  return response.json();
}
async function init() {
  translate();
  try {
    const snapshot=await read('content/observatorio.json');
    if(snapshot.schemaVersion!==1||!snapshot.works?.length||!snapshot.people?.length) throw Error('Invalid observatory snapshot');
    data=snapshot;
    people=[...data.people].sort((a,b)=>a.name.localeCompare(b.name,'pt'));
    hubs=[...new Set(data.people.map(person=>person.hub))];
    lookup=new Map(people.map(person=>[person.id,person]));
    setupFilters();
    render();
    form.addEventListener('change',event=>{if(keys.includes(event.target.name))setFilter(event.target.name,event.target.value);});
    form.addEventListener('reset',event=>{event.preventDefault();for(const key of keys){filters[key]='';form.elements[key].value='';}render();});
    $('#intel-export').addEventListener('click',exportCsv);
  } catch(error) {
    console.error(error);
    $('#intel-status').removeAttribute('data-intel');
    $('#intel-status').textContent=tr('failed');
  }
}
init();
