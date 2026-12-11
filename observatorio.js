import { counts, filteredWorks, network, withCurrentRoster } from './observatorio-dados.js?v=20261211-cadastro';
import { languages } from './observatorio-textos.js?v=20261204-revisoes';

const $ = selector => document.querySelector(selector);
const form = $('#intel-filters');
const params = new URLSearchParams(location.search);
const keys = ['from','to','person','institution','hub','topic','oa'];
const filters = Object.fromEntries(keys.map(key => [key,params.get(key) ?? '']));
const graph = $('#intel-graph');
let selected = params.get('author') ?? '';
let edgeSelected = params.get('edge') ?? '';
const view = {x:0,y:0,zoom:1};
const selectKeys = ['hub','institution','person'];
const palette = ['#0958a4','#00755b','#ac3e00','#663999','#a21d56','#346d89','#77600b','#394f74'];
let lang = document.documentElement.lang === 'en' ? 'en' : 'pt';
let data, people, hubs, lookup, filtered, graphData;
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
  for (const [key,value] of Object.entries({...filters,author:selected,edge:edgeSelected,min:$('#graph-min').value==='1'?'':$('#graph-min').value,cross:$('#graph-cross').checked?'1':''})) {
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
  const calendarFrom = Number(filters.from || data.periodStart.slice(0, 4));
  const calendarTo = Number(filters.to || data.historical.years.at(-1)?.year);
  const calendarYears = data.historical.years.filter(({year}) => year >= calendarFrom && year <= calendarTo);
  const calendarHeading = tr('calendarWorks') + ' (' + (calendarFrom === calendarTo ? calendarFrom : calendarFrom + '–' + calendarTo) + ')';
  const calendarTotal = calendarYears.reduce((total, {count}) => total + count, 0);
  $('#intel-calendar-scope').hidden = !calendarYears.length;
  const metrics=[
    ['cohort',fmt(scoped.length)],['coverage',fmt(scoped.filter(person=>person.orcid).length)+' / '+fmt(scoped.length)],
    ['institutes',fmt(unique(scoped.map(person=>person.institution)))],['hubs',fmt(unique(scoped.map(person=>person.hub)))],
    ['catalogueWorks',fmt(filtered.length)],['calendarWorks',calendarYears.length?fmt(calendarTotal):tr('unavailable')],['countries',countryWorks.length?fmt(unique(countryWorks.flatMap(work=>work.extra.countries))):tr('unavailable')],
    ['oa',verifiedOA.length?percent(verifiedOA.filter(work=>work.oa==='open').length/verifiedOA.length):tr('unavailable')],
    ['citations',cited.length?fmt(cited.reduce((total,work)=>total+work.extra.citations,0)):tr('unavailable')],['updated',date]
  ];
  $('#intel-metrics').replaceChildren(...metrics.map(([key,value])=>{
    const row=el('div');
    row.append(el('dt',key==='calendarWorks'?calendarHeading:tr(key)),el('dd',value));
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

function workList(works) {
  const list=el('ul',null,'intel-work-list');
  for (const work of works) {
    const row=el('li');
    const href=/^10\.\d{4,9}\//.test(work.doi) ? 'https://doi.org/'+encodeURI(work.doi) : work.id;
    row.append(href?link(work.title,href):el('span',work.title),document.createTextNode(' · '+[work.year,work.journal].filter(Boolean).join(' · ')));
    list.append(row);
  }
  return list;
}
function profile(person) {
  const group=el('p');
  const links=[];
  if (person.orcid) links.push(link('ORCID','https://orcid.org/'+person.orcid));
  if (/^https:\/\/openalex\.org\/A\d+$/.test(person.profile??'')) links.push(link('OpenAlex',person.profile));
  links.forEach((node,i)=>{if(i)group.append(' · ');group.append(node);});
  return group;
}
function selectNode(id,focus=false) {
  selected=id;
  edgeSelected='';
  drawGraph();
  renderContext();
  $('#graph-person').value=id;
  updateUrl();
  if (focus) $('#graph-detail h3')?.focus();
}
function pickEdge(edge) {
  selected='';
  edgeSelected=edge.a+':'+edge.b;
  $('#graph-person').value='';
  drawGraph();
  renderContext();
  updateUrl();
  $('#graph-detail h3')?.focus();
}
function renderContext() {
  const panel=$('#graph-detail');
  const edge=graphData.edges.find(item=>item.a+':'+item.b===edgeSelected);
  const node=lookup.get(selected);
  const heading=el('h3',edge?lookup.get(edge.a).name+' ↔ '+lookup.get(edge.b).name:node?.name??tr('choose'));
  heading.tabIndex=-1;
  panel.replaceChildren(heading);
  if (edge) {
    panel.append(el('p',tr('shared')+': '+fmt(edge.works.length)),workList(edge.works));
    return;
  }
  if (!node) return;
  panel.append(el('p',node.institution+' · '+hubLabel(node.hub)),profile(node));
  const result=graphData.nodes.get(selected);
  const publications = filtered.filter(work=>work.authors.includes(selected));
  if (result) {
    panel.append(el('p',tr('degree')+': '+fmt(result.edges.length)+' · '+tr('weighted')+': '+fmt(result.edges.reduce((sum,item)=>sum+item.works.length,0))));
    if (result.edges.length) panel.append(table([tr('collaborators'),tr('shared')],result.edges.map(edge=>[
      button(lookup.get(edge.a===selected?edge.b:edge.a).name,()=>pickEdge(edge)),fmt(edge.works.length)
    ])));
  }
  const topics=counts(publications,work=>work.topics).slice(0,5).map(([topic])=>topic);
  if (topics.length) panel.append(el('p',tr('topics')+': '+topics.join(' · ')));
  if (publications.length) {
    const details=el('details');
    details.append(el('summary',tr('works')+' ('+fmt(publications.length)+')'),workList(publications));
    panel.append(details);
  } else panel.append(el('p',tr('empty')));
}
function drawGraph() {
  const layer=svg('g',{transform:`translate(${view.x} ${view.y}) scale(${view.zoom})`});
  const positions=new Map();
  const activeEdges=new Set(graphData.nodes.get(selected)?.edges??[]);
  const connected=new Set([...activeEdges].flatMap(edge=>[edge.a,edge.b]));
  for (const [hubIndex,hub] of hubs.entries()) {
    const nodes=[...graphData.nodes.values()].filter(node=>node.hub===hub);
    const angle=hubIndex*2*Math.PI/hubs.length-Math.PI/2;
    const cx=330+215*Math.cos(angle);
    const cy=230+153*Math.sin(angle);
    nodes.forEach((node,i)=>{
      const turn=i*2.399963;
      const r=nodes.length===1?0:11*Math.sqrt(i);
      positions.set(node.id,[cx+r*Math.cos(turn),cy+r*Math.sin(turn)]);
    });
  }
  for (const edge of graphData.edges) {
    const [x1,y1]=positions.get(edge.a);
    const [x2,y2]=positions.get(edge.b);
    const active=activeEdges.has(edge)||edge.a+':'+edge.b===edgeSelected;
    const line=svg('line',{x1,y1,x2,y2,stroke:active?'#0c417d':'#658faf','stroke-opacity':active ? .92 : (selected || edgeSelected ? .16 : .48),'stroke-width':Math.min(8,1+Math.sqrt(edge.works.length))});
    line.addEventListener('click',()=>{if(!dragged)pickEdge(edge);});
    layer.append(line);
  }
  for (const node of graphData.nodes.values()) {
    const [cx,cy]=positions.get(node.id);
    const metric=$('#graph-size').value;
    const circle=svg('circle',{cx,cy,r:Math.min(12,4+Math.sqrt(node[metric].length)*.65),fill:palette[hubs.indexOf(node.hub)],tabindex:node.id===(graphData.nodes.has(selected)?selected:graphData.nodes.keys().next().value)?'0':'-1',role:'button',
      'aria-label':node.name,opacity:selected && node.id!==selected && !connected.has(node.id) ? .4 : 1,stroke:node.id===selected?'#0b1c2b':'white','stroke-width':node.id===selected?3:1});
    const title=svg('title',{});
    title.textContent=node.name+' · '+hubLabel(node.hub);
    circle.append(title);
    circle.addEventListener('click',()=>{if(!dragged)selectNode(node.id,true);});
    circle.addEventListener('keydown',event=>{
      if (event.key==='Enter'||event.key===' ') {event.preventDefault();selectNode(node.id,true);}
    });
    layer.append(circle);
  }
  graph.replaceChildren(layer);
}
function networkView(scoped) {
  let inside=scoped;
  if (filters.person) {
    const matches=new Set(filtered.flatMap(work=>work.authors));
    inside=people.filter(person=>matches.has(person.id)||person.id===filters.person);
  }
  graphData=network(filtered,inside,Math.max(1,Number($('#graph-min').value)||1),$('#graph-cross').checked);
  const {edges,nodes,matrix,components,density}=graphData;
  $('#graph-metrics').textContent=[
    ['nodes',nodes.size],['edges',edges.length],['crossCount',edges.filter(edge=>lookup.get(edge.a).hub!==lookup.get(edge.b).hub).length],['components',components]
  ].map(([key,value])=>tr(key)+': '+fmt(value)).concat(tr('density')+': '+percent(density)).join(' · ');
  options($('#graph-person'),inside.map(person=>[person.id,person.name]),selected,tr('choose'));
  $('#graph-legend').replaceChildren(...hubs.map((hub,i)=>{
    const label=el('span');
    const swatch=el('i');
    swatch.style.background=palette[i];
    label.append(swatch,document.createTextNode(hubLabel(hub)));
    return label;
  }));
  $('#graph-edges').replaceChildren(edges.length?table([tr('collaborators'),tr('shared')],edges.map(edge=>[
    button(lookup.get(edge.a).name+' ↔ '+lookup.get(edge.b).name,()=>pickEdge(edge)),fmt(edge.works.length)
  ])):el('p',tr('empty')));
  $('#graph-matrix').replaceChildren(table([tr('hub'),...hubs.map(hubLabel)],hubs.map(a=>[
    hubLabel(a),...hubs.map(b=>fmt(matrix.get([a,b].sort().join(':'))?.size??0))
  ])));
  drawGraph();
  renderContext();
}
function exportCsv() {
  const escape = value => {
    const raw=String(value??'');
    const safe=/^[=+\-@\t\r]/.test(raw)?"'"+raw:raw;
    return '"'+safe.replaceAll('"','""')+'"';
  };
  const basis=tr('method1')+' '+tr('method2');
  const header=[tr('work'),tr('year'),tr('journal'),'DOI','OpenAlex',tr('oa'),tr('topic'),'ORCID',tr('citations'),tr('countries'),'Source','Period start','Snapshot','Methodology','Filters',
    tr('csvAbstract'),tr('csvKeywords')];
  const rows=filtered.map(work=>[
    work.title,work.year,work.journal,work.doi,work.id,work.extra?.status??work.oa,
    work.topics.join(' | '),work.authors.join(' | '),work.extra?.citations,work.extra?.countries?.join(' | '),
    data.source,data.periodStart,data.generatedAt,basis,JSON.stringify(filters),
    work.extra?.abstract,work.extra?.keywords?.join(' | ')
  ]);
  const csv=[header,...rows].map(row=>row.map(escape).join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
  const download=link(tr('csv'),url);
  download.download='ineo-openalex.csv';
  download.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function render() {
  filtered=filteredWorks(data.works,people,filters);
  const scoped=currentPeople();
  observatory(scoped);
  networkView(scoped);
  $('#intel-export').disabled=!filtered.length;
  updateUrl();
}
function zoom(factor) {
  const next=Math.max(1,Math.min(5,view.zoom*factor));
  const ratio=next/view.zoom;
  view.x=330-(330-view.x)*ratio;
  view.y=230-(230-view.y)*ratio;
  view.zoom=next;
  drawGraph();
}
let drag,dragged=false;
graph.addEventListener('pointerdown',event=>{
  drag={x:event.clientX,y:event.clientY};
  dragged=false;
});
graph.addEventListener('pointermove',event=>{
  if (!drag||!graphData) return;
  const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
  if (!dragged&&Math.hypot(dx,dy)<5) return;
  if (!dragged) graph.setPointerCapture(event.pointerId);
  const scale=660/graph.getBoundingClientRect().width;
  view.x+=dx*scale;view.y+=dy*scale;
  drag={x:event.clientX,y:event.clientY};dragged=true;
  graph.firstElementChild?.setAttribute('transform',`translate(${view.x} ${view.y}) scale(${view.zoom})`);
});
for (const event of ['pointerup','pointercancel','pointerleave']) graph.addEventListener(event,()=>{drag=null;});
graph.addEventListener('keydown',event=>{
  if (!graphData) return;
  const moves={ArrowLeft:[22,0],ArrowRight:[-22,0],ArrowUp:[0,22],ArrowDown:[0,-22]};
  if (moves[event.key]) {event.preventDefault();view.x+=moves[event.key][0];view.y+=moves[event.key][1];drawGraph();graph.focus();}
});
graph.tabIndex=0;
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
    snapshot.people=await withCurrentRoster(snapshot.people);
    data=snapshot;
    people=[...data.people].sort((a,b)=>a.name.localeCompare(b.name,'pt'));
    hubs=[...new Set(data.people.map(person=>person.hub))];
    lookup=new Map(people.map(person=>[person.id,person]));
    $('#graph-min').value=Math.max(1,Number(params.get('min'))||1);
    $('#graph-cross').checked=params.get('cross')==='1';
    setupFilters();
    render();
    form.addEventListener('change',event=>{if(keys.includes(event.target.name))setFilter(event.target.name,event.target.value);});
    form.addEventListener('reset',event=>{event.preventDefault();for(const key of keys){filters[key]='';form.elements[key].value='';}render();});
    $('#intel-export').addEventListener('click',exportCsv);
    $('#graph-person').addEventListener('change',event=>selectNode(event.target.value,true));
    for (const selector of ['#graph-min','#graph-size','#graph-cross']) {
      $(selector).addEventListener('change',()=>{networkView(currentPeople());updateUrl();});
    }
    $('#graph-plus').addEventListener('click',()=>zoom(1.3));
    $('#graph-minus').addEventListener('click',()=>zoom(1/1.3));
    $('#graph-reset').addEventListener('click',()=>{
      Object.assign(view,{x:0,y:0,zoom:1});
      selected='';
      edgeSelected='';
      $('#graph-min').value='1';
      $('#graph-size').value='works';
      $('#graph-cross').checked=false;
      form.reset();
    });
  } catch(error) {
    console.error(error);
    $('#intel-status').removeAttribute('data-intel');
    $('#intel-status').textContent=tr('failed');
  }
}
init();
