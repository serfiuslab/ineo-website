import { filterGlobal, summarize } from './global-data.js';
import { normalize, counts, withCurrentRoster } from './observatorio-dados.js?v=20261211-cadastro';
import { copy } from './global-copy.js';
const $=id=>document.getElementById(id);
const form=$('global-filters');
const map=$('global-map');
const keys=['from','to','country','continent','institution','researcher','affiliation','hub','topic','oa'];
const params=new URLSearchParams(location.search);
const filters=Object.fromEntries(keys.map(key=>[key,params.get(key)||'']));
const view={zoom:1,x:0,y:0};
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let lang=document.documentElement.lang==='en'?'en':'pt';
let data,world,geo,people,years,stats,active,detailGroup,first,drag,timer,details;
let selected=params.get('dest')||'';
let detailToken=0;
const t=key=>copy[key]?.[lang==='pt'?0:1]??key;
const n=value=>value==null?'—':new Intl.NumberFormat(lang).format(value);
const pct=value=>value==null?'—':new Intl.NumberFormat(lang,{style:'percent',maximumFractionDigits:1}).format(value);
const country=code=>new Intl.DisplayNames([lang],{type:'region',fallback:'code'}).of(code);
const fmtDate=value=>new Intl.DateTimeFormat(lang,{dateStyle:'medium',timeZone:'UTC'}).format(new Date(value));
const distinct=values=>[...new Set(values)];
function el(tag,text,attrs={}) {
  const node=document.createElement(tag);
  if(text!=null) node.textContent=text;
  for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
  return node;
}
function svg(tag,attrs={}) {
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
  return node;
}
function button(text,fn) {
  const node=el('button',text,{type:'button'});
  node.addEventListener('click',fn);
  return node;
}
function link(text,href) {return el('a',text,{href});}
function table(head,rows) {
  const wrapper=el('div',null,{class:'global-table',tabindex:'0','aria-label':head.join(' / ')});
  const grid=el('table');
  const line=grid.createTHead().insertRow();
  for(const title of head) line.append(el('th',title,{scope:'col'}));
  const body=grid.createTBody();
  for(const row of rows) {
    const tr=body.insertRow();
    for(const column of row) tr.insertCell().append(column instanceof Node?column:String(column));
  }
  wrapper.append(grid);
  return wrapper;
}
function setOptions(select,items,value) {
  const options=items.map(([key,label])=>new Option(label,key));
  select.replaceChildren(new Option(t('all'),''),...options);
  select.value=items.some(([key])=>String(key)===value)?value:'';
}
function setupFilters() {
  const pairs=(values,label=String)=>distinct(values).map(key=>[key,label(key)]).sort((a,b)=>a[1].localeCompare(b[1],lang,{numeric:true}));
  const countryCodes=distinct(data.rows.flatMap(row=>Object.keys(row.countries)));
  const options={
    from:pairs(years),to:pairs(years),country:pairs(countryCodes,country),continent:pairs(countryCodes.map(code=>geo[code]?.continent||'Unknown'),t),
    institution:pairs(Object.keys(data.institutions),key=>data.institutions[key].name||key),
    researcher:pairs([...people.keys()],key=>people.get(key).name),
    affiliation:pairs(data.people.map(item=>item.institution)),hub:pairs(data.people.map(item=>item.hub),t),
    topic:pairs(data.rows.flatMap(row=>row.topics)),oa:pairs(['open',...data.rows.map(row=>row.oa??'unknown')],t)
  };
  for(const key of keys) {
    let field=form.elements[key];
    if(!field) {
      field=el('select',null,{name:key});
      const label=el('label');
      label.append(el('span',t(key),{'data-global':key}),field);
      form.append(label);
    }
    setOptions(field,options[key],filters[key]);
    filters[key]=field.value;
  }
}
function translated() {
  document.querySelectorAll('[data-global]').forEach(node=>node.textContent=t(node.dataset.global));
  document.querySelectorAll('[data-global-aria]').forEach(node=>node.setAttribute('aria-label',t(node.dataset.globalAria)));
  $('map-search').placeholder=t('mapSearch');
  $('global-status').textContent=t('loading');
}
function setFilter(key,value) {
  filters[key]=value;
  form.elements[key].value=value;
  render();
}
function settings() {
  const mode=$('time-mode').value;
  const year=$('time-year').value;
  if(mode==='year') return {...filters,from:year,to:year};
  if(mode==='cumulative') return {...filters,to:year};
  return filters;
}
function url() {
  const next=new URLSearchParams();
  const values={...filters,dest:selected,mode:$('map-mode').value==='links'?'':$('map-mode').value,
    time:$('time-mode').value==='range'?'':$('time-mode').value,year:$('time-mode').value==='range'?'':$('time-year').value};
  for(const [key,value] of Object.entries(values)) if(value) next.set(key,value);
  history.replaceState(null,'',location.pathname+(next.size?'?'+next:'')+location.hash);
}
const project=([lon,lat])=>[500+lon*1000/360,250-lat*2.75];
const brazil=project([-52,-12]);
function boundary(feature) {
  return feature.polygons.flatMap(poly=>poly.map(ring=>ring.map((point,i)=>(i?'L':'M')+project(point).map(value=>value.toFixed(1)).join(' ')).join('')+'Z')).join('');
}
function arc([x,y]) {
  const [a,b]=brazil;
  if(x-a>500) x-=1000;
  if(a-x>500) x+=1000;
  const curve=Math.min(130,Math.abs(x-a)*.29+25);
  return [-1000,0,1000].map(shift=>`M ${a+shift} ${b} Q ${(a+x)/2+shift} ${(b+y)/2-curve} ${x+shift} ${y}`).join(' ');
}
function target(node,label,action) {
  node.classList.add('active');
  node.setAttribute('aria-label',label);
  const title=svg('title');
  title.textContent=label;
  node.append(title);
  node.addEventListener('pointerenter',()=>{$('map-tooltip').textContent=label;$('map-tooltip').hidden=false;});
  node.addEventListener('pointerleave',()=>{$('map-tooltip').hidden=true;});
  node.addEventListener('click',()=>{if(!drag?.moved)action();});
}
function point(layer,[x,y],r,fill) {
  const marker=svg('circle',{cx:x,cy:y,r,fill,stroke:'#fff','stroke-width':1.4,'vector-effect':'non-scaling-stroke'});
  layer.append(marker);
  return marker;
}
function transform() {
  map.firstElementChild?.setAttribute('transform',`translate(${view.x} ${view.y}) scale(${view.zoom})`);
  map.classList.toggle('is-pannable',view.zoom>1);
}
function drawMap() {
  const mode=$('map-mode').value;
  const layer=svg('g');
  for(let lon=-150;lon<180;lon+=30) {
    const [x]=project([lon,0]);layer.append(svg('path',{d:`M ${x} 25 V 455`,stroke:'#bbd7df','stroke-width':.55}));
  }
  for(let lat=-60;lat<=75;lat+=15) {
    const [,y]=project([0,lat]);layer.append(svg('path',{d:`M 0 ${y} H 1000`,stroke:'#bbd7df','stroke-width':.55}));
  }
  const max=Math.max(1,...[...stats.countries.values()].map(rows=>rows.length));
  for(const feature of world.features) {
    const key=feature.code;
    const count=stats.countries.get(key)?.length||0;
    const path=svg('path',{d:feature.path,class:'land'+(key&&selected===key?' selected':''),'fill-rule':'evenodd'});
    if(count&&mode==='heat') path.style.fill=`hsl(188 56% ${82-48*Math.sqrt(count/max)}%)`;
    if(count&&mode!=='heat') path.style.fill='#e4f1ed';
    if(count) target(path,country(key)+' · '+n(count),()=>choose(key));
    layer.append(path);
  }
  if(mode==='links') {
    for(const [key,rows] of stats.countries) {
      const position=geo[key]?.point;
      if(!position) continue;
      const projected=project(position);
      layer.append(svg('path',{d:arc(projected),class:'global-arc'+(selected===key?' selected':''),'stroke-width':1+5*Math.sqrt(rows.length/max)}));
      const firstInYear=$('time-mode').value!=='range' && first.get(key)===Number($('time-year').value);
      target(point(layer,projected,selected===key?6:firstInYear?5:3.6,firstInYear?'#11825d':'#08738d'),
        country(key)+' · '+n(rows.length)+(firstInYear?' · '+t('first'):''),()=>choose(key));
    }
  } else if(mode==='institutions') {
    const clusters=new Map();
    for(const [id] of stats.institutions) {
      const institution=data.institutions[id];
      if(!institution?.point) continue;
      const [x,y]=project(institution.point);
      const size=18/view.zoom;
      const key=[Math.floor(x/size),Math.floor(y/size)].join(':');
      if(!clusters.has(key)) clusters.set(key,[]);
      clusters.get(key).push({id,x,y});
    }
    for(const group of clusters.values()) {
      const center=['x','y'].map(axis=>group.reduce((sum,item)=>sum+item[axis],0)/group.length);
      const marker=point(layer,center,Math.min(11,3.6+Math.sqrt(group.length)*1.3)/Math.sqrt(view.zoom),'#0a8065');
      const one=group.length===1;
      target(marker,one?data.institutions[group[0].id].name:t('institutionCluster')+' · '+n(group.length),
        ()=>one?choose(group[0].id):choose('',group.map(item=>item.id)));
    }
  } else {
    for(const [key,rows] of stats.countries) {
      if(!geo[key]?.point) continue;
      target(point(layer,project(geo[key].point),2.9,'#065c73'),country(key)+' · '+n(rows.length),()=>choose(key));
    }
  }
  point(layer,brazil,9,'#0b735a');
  const label=svg('text',{x:brazil[0]+13,y:brazil[1]+5,fill:'#13334e','font-weight':800,'font-size':16});
  label.textContent='INEO';layer.append(label);
  map.replaceChildren(layer);
  map.classList.toggle('global-motion',$('map-motion').checked&&!motion.matches);
  transform();
}
function metrics() {
  const scoped=data.consulted.filter(id=>{
    const member=people.get(id);
    return (!filters.researcher||id===filters.researcher)&&(!filters.affiliation||member.institution===filters.affiliation)&&(!filters.hub||member.hub===filters.hub);
  });
  const linked=scoped.filter(id=>stats.people.has(id)).length;
  const values=[['allWorks',n(stats.unique.length)],['international',n(stats.international.length)],['rate',pct(stats.rate)],['unclassified',n(stats.unknown)],
    ['countries',n(stats.countries.size)],['institutions',n(stats.institutions.size)],['authors',n(stats.people.size)],['authorRate',pct(scoped.length?linked/scoped.length:null)+' ('+n(linked)+'/'+n(scoped.length)+')'],
    ['citations',n(stats.citations)],['openShare',pct(stats.open)],['synced',fmtDate(data.syncedAt)]];
  $('global-metrics').replaceChildren(...values.map(([key,value])=>{const node=el('div');node.append(el('dt',t(key)),el('dd',value));return node;}));
  $('global-coverage').textContent=[
    t('coverage')+' '+data.consulted.length+'/'+data.rosterSize,
    t('metadata')+' '+data.metadata.worksFound+'/'+data.rows.length,
    t('geography')+' '+data.metadata.withGeography+'/'+Object.keys(data.institutions).length,
    t('incomplete')+' '+n(active.filter(row=>row.incomplete).length),
    t('openShare')+' '+n(stats.knownOA)+'/'+n(stats.international.length),
    t('citations')+' '+n(stats.cited)+'/'+n(stats.international.length)
  ].join(' · ');
}
const ranked=map=>[...map].sort((a,b)=>b[1].length-a[1].length);
function graphTable(title,headers,rows,bars=[]) {
  const node=el('details');
  node.append(el('summary',t(title)));
  if(bars.length) {
    const box=el('div',null,{class:'global-bars','aria-hidden':'true'});
    const max=Math.max(1,...bars.map(([,value])=>value));
    for(const [name,value] of bars.slice(0,8)) {
      const row=el('div'),bar=el('i');
      bar.style.width=value/max*100+'%';
      row.append(el('span',name),bar,el('b',n(value)));box.append(row);
    }
    node.append(box);
  }
  node.append(rows.length?table(headers,rows):el('p',t('none')));
  return node;
}
function topicLink(topic) {
  const anchor=observatoryLink({topic});
  anchor.textContent=t('exploreTopic');
  return anchor;
}
function observatoryLink(extra={}) {
  const state={from:settings().from,to:settings().to,person:filters.researcher,hub:filters.hub,institution:filters.affiliation,topic:filters.topic,...extra};
  return link(t('observe'),'observatorio.html?'+new URLSearchParams(Object.entries(state).filter(([,value])=>value)));
}
function annualGraphics(status) {
  const wrapper=el('div',null,{class:'global-sparks'});
  const metrics=[
    ['international',result=>result.international.length,n],['rate',result=>result.rate,pct],
    ['countries',result=>result.countries.size,n],['institutions',result=>result.institutions.size,n],
    ['authors',result=>result.people.size,n]
  ];
  for(const [key,metric,format] of metrics) {
    const values=status.map(([year,result])=>[year,metric(result)]).filter(([,value])=>value!==null);
    const chart=el('figure');
    const graphic=svg('svg',{viewBox:'0 0 180 58','aria-hidden':'true'});
    const max=Math.max(.01,...values.map(([,value])=>value));
    const points=values.map(([,value],i)=>[12+i*156/Math.max(1,values.length-1),48-value*39/max]);
    graphic.append(svg('path',{d:'M 10 49 H 170',stroke:'#aec8d8'}));
    if(points.length>1) graphic.append(svg('polyline',{points:points.map(pair=>pair.join(',')).join(' '),fill:'none',stroke:'#087e87','stroke-width':2.5}));
    points.forEach(([cx,cy])=>graphic.append(svg('circle',{cx,cy,r:4,fill:'#087e87'})));
    chart.append(el('figcaption',t(key)),graphic,el('p',values.map(([year,value])=>year+' · '+format(value)).join(' / ')));
    wrapper.append(chart);
  }
  return wrapper;
}
function analysis() {
  const status=years.map(year=>[year,summarize(active.filter(row=>row.year===year),geo)]);
  const byCountries=ranked(stats.countries);
  const byInstitutions=ranked(stats.institutions);
  const byContinents=ranked(stats.continents);
  const byTopics=counts(stats.international,row=>row.topics).slice(0,20);
  const topicYears=byTopics.slice(0,6).flatMap(([topic])=>status.map(([year,result])=>[topic,year,n(result.international.filter(row=>row.topics.includes(topic)).length)]));
  const countryRows=byCountries.map(([key,rows])=>{
    const result=summarize(rows.map(row=>({...row,countries:{[key]:row.countries[key]}})),geo);
    return [button(country(key),()=>choose(key)),n(rows.length),n(result.institutions.size),n(result.people.size),n(result.citations),pct(result.open),first.get(key)];
  });
  const views=[
    graphTable('annual',['year','international','rate','countries','institutions','authors'].map(t),status.map(([year,result])=>[year,n(result.international.length),pct(result.rate),n(result.countries.size),n(result.institutions.size),n(result.people.size)]),status.map(([year,result])=>[year,result.international.length])),
    graphTable('countriesList',['country','works','institutions','authors','citations','openShare','first'].map(t),countryRows,byCountries.map(([key,rows])=>[country(key),rows.length])),
    graphTable('continentsList',['continent','works'].map(t),byContinents.map(([key,rows])=>[button(t(key),()=>setFilter('continent',key)),n(rows.length)]),byContinents.map(([key,rows])=>[t(key),rows.length])),
    graphTable('institutions',['institution','country','works'].map(t),byInstitutions.map(([key,rows])=>[button(data.institutions[key].name||key,()=>choose(key)),country(data.institutions[key].country),n(rows.length)])),
    graphTable('byRoster',['affiliation','authors'].map(t),counts([...stats.people],id=>[people.get(id)?.institution]).map(([key,total])=>[button(key,()=>setFilter('affiliation',key)),n(total)])),
    graphTable('topics',['topic','works','analysis'].map(t),byTopics.map(([topic,total])=>[button(topic,()=>setFilter('topic',topic)),n(total),topicLink(topic)])),
    graphTable('topicTrend',['topic','year','works'].map(t),topicYears)
  ];
  views[0].insertBefore(annualGraphics(status),views[0].lastElementChild);
  views[0].open=true;
  $('global-analysis').replaceChildren(...views);
}

function loadDetails() {
  details??=read('content/global-publications.json').then(snapshot=>{
    if(snapshot.schemaVersion!==1||snapshot.syncedAt!==data.syncedAt) throw Error('Publication snapshot mismatch');
    return snapshot.works;
  }).catch(error=>{details=null;throw error;});
  return details;
}
function detailWorks(container,rows,token) {
  container.append(el('h3',t('works')),el('p',t('loading')));
  loadDetails().then(works=>{
    if(token!==detailToken) return;
    const search=el('input',null,{type:'search',placeholder:t('findWork'),'aria-label':t('findWork')});
    const sort=el('select',null,{'aria-label':t('sort')});
    sort.append(new Option(t('recent'),'recent'),new Option(t('cited'),'cited'));
    const controls=el('div',null,{class:'global-tools'});
    controls.append(search,sort);
    const list=el('div');
    let limit=10;
    function show() {
      const query=normalize(search.value);
      const matching=rows.filter(row=>{
        const work=works[row.key];
        return work&&normalize([work.title,work.doi,work.journal,...work.authors].join(' ')).includes(query);
      }).sort((a,b)=>sort.value==='cited'?(b.citations??-1)-(a.citations??-1)||b.year-a.year
        :b.year-a.year||works[a.key].title.localeCompare(works[b.key].title,lang));
      const publications=el('ol');
      for(const row of matching.slice(0,limit)) {
        const work=works[row.key];
        const item=el('li');
        item.append(el('strong',work.title),el('p',[work.authors.join(', '),row.year,work.journal,t(row.oa??'unknown')].filter(Boolean).join(' · ')));
        if(/^10\.\d{4,9}\//.test(work.doi??'')) item.append(link('DOI','https://doi.org/'+encodeURI(work.doi)), ' · ');
        if(/^https:\/\/openalex.org\/W\d+$/.test(row.id)) item.append(link('OpenAlex',row.id));
        publications.append(item);
      }
      list.replaceChildren(matching.length?publications:el('p',t('none')));
      if(matching.length>limit) list.append(button(t('more'),()=>{limit+=10;show();}));
    }
    for(const [input,event] of [[search,'input'],[sort,'change']]) input.addEventListener(event,()=>{limit=10;show();});
    container.replaceChildren(el('h3',t('works')),controls,list);
    show();
  }).catch(()=>{if(token===detailToken) container.replaceChildren(el('p',t('detailFailure')));});
}
function choose(id,group) {
  selected=id;
  detailGroup=group;
  drawMap();
  panel();
  url();
  const heading=$('global-detail').querySelector('h2');
  heading?.focus({preventScroll:true});
}
function panel() {
  const token=++detailToken;
  const box=$('global-detail');
  if(detailGroup?.length) {
    box.replaceChildren(el('h2',t('institutionCluster'),{tabindex:'-1'}),table([t('institution'),t('works')],detailGroup.map(id=>[
      button(data.institutions[id].name,()=>choose(id)),n(stats.institutions.get(id)?.length||0)])));
    return;
  }
  const institution=data.institutions[selected];
  const isCountry=/^[A-Z]{2}$/.test(selected);
  const rows=institution?stats.institutions.get(selected):isCountry?stats.countries.get(selected):null;
  if(!selected||(!institution&&!isCountry)) {
    box.replaceChildren(el('h2',t('choose'),{tabindex:'-1'}),el('p',t('chooseNote')));
    return;
  }
  const code=institution?.country||selected;
  const flag=String.fromCodePoint(...[...code].map(letter=>127397+letter.charCodeAt(0)));
  const heading=el('h2',flag+' '+(institution?.name||country(code)),{tabindex:'-1'});
  const placeNames=['pt','en'].map(language=>new Intl.DisplayNames(language,{type:'region'}).of(code)).join(' / ');
  box.replaceChildren(heading,el('p',placeNames));
  if(!rows?.length) {box.append(el('p',t('none')));return;}
  const localized=rows.map(row=>({...row,countries:{[code]:institution?[selected]:(row.countries[code]??[])}}));
  const group=summarize(localized,geo);
  box.append(el('p',[
    n(rows.length)+' '+t('works'),n(group.institutions.size)+' '+t('institutions'),n(group.people.size)+' '+t('authors'),
    n(group.citations)+' '+t('citations'),pct(group.open)+' '+t('openShare')
  ].join(' · ')));
  const tools=el('div',null,{class:'global-tools'});
  tools.append(button(t('filterThis'),()=>setFilter(institution?'institution':'country',selected)),observatoryLink());
  if(institution?.ror && /^https:\/\/ror.org\/[a-z0-9]+$/i.test(institution.ror)) tools.append(link('ROR',institution.ror));
  if(institution) tools.append(link('OpenAlex',institution.id));
  box.append(tools);
  if(isCountry&&first.has(code)) box.append(el('p',t('first')+': '+first.get(code)));
  box.append(
    graphTable('annual',[t('year'),t('works')],years.map(year=>[year,n(rows.filter(row=>row.year===year).length)])),
    graphTable('institutions',[t('institution'),t('works')],ranked(group.institutions).map(([key,works])=>[button(data.institutions[key].name||key,()=>choose(key)),n(works.length)])),
    graphTable('authors',[t('researcher'),t('works'),t('analysis')],counts(rows,row=>row.people).map(([id,total])=>[button(people.get(id).name,()=>setFilter('researcher',id)),n(total),observatoryLink({person:id})])),
    graphTable('topics',[t('topic'),t('works'),t('analysis')],counts(rows,row=>row.topics).slice(0,15).map(([topic,total])=>[button(topic,()=>setFilter('topic',topic)),n(total),topicLink(topic)]))
  );
  const publications=el('section');
  box.append(publications);
  detailWorks(publications,rows,token);
}
function find() {
  const q=normalize($('map-search').value);
  const output=$('map-search-results');
  output.replaceChildren();
  output.hidden=!q;
  if(!q)return;
  const matches=[...stats.countries.keys()].map(key=>[key,country(key)]).concat(
    [...stats.institutions.keys()].map(key=>[key,data.institutions[key].name]));
  const results=matches.filter(([,name])=>normalize(name).includes(q)).slice(0,16);
  output.append(...(results.length?results.map(([key,name])=>button(name,()=>choose(key))):[el('p',t('none'))]));
}
async function exportData() {
  const citations='OpenAlex';
  const button=$('global-export');
  button.disabled=true;
  try {
    const works=await loadDetails();
    const csv=(value)=>{
      const field=String(value??'');
      const safe=/^[=+@\-\t\r]/.test(field)?"'"+field:field;
      return '"'+safe.replaceAll('"','""')+'"';
    };
    const headers=['Title','Year','DOI','OpenAlex','Classification','Observed country codes','Foreign institutions (OpenAlex IDs)','INEO researcher IDs','Accumulated citations','Open access','Source','Period start','Snapshot','OpenAlex coverage','Filters','Methodology'];
    const records=active.map(row=>[works[row.key]?.title,row.year,works[row.key]?.doi,row.id,row.status,Object.keys(row.countries).join('|'),
      distinct(Object.values(row.countries).flat()).join('|'),row.people.join('|'),row.citations,row.oa,citations,data.periodStart,data.syncedAt,
      data.consulted.length+'/'+data.rosterSize,JSON.stringify(settings()),[1,2,3].map(i=>t('method'+i)).join(' ')]);
    const blob=new Blob(['\uFEFF',[headers,...records].map(row=>row.map(csv).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const download=link(t('export'),url);
    download.download='ineo-global.csv';
    download.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  } catch(error) {
    $('global-status').textContent=t('detailFailure');
  } finally { button.disabled=!active.length; }
}
function render() {
  active=filterGlobal(data.rows,data.people,geo,settings());
  stats=summarize(active,geo);
  $('time-label').textContent=$('time-mode').value==='range'?t('range'):t('year')+' '+$('time-year').value;
  $('global-status').textContent='OpenAlex · '+fmtDate(data.syncedAt)+' · '+n(active.length)+' '+t('allWorks').toLowerCase();
  $('global-export').disabled=!active.length;
  drawMap();metrics();analysis();panel();find();url();
}
function zoom(factor) {
  const next=Math.min(7,Math.max(1,view.zoom*factor));
  view.x=500-(500-view.x)*next/view.zoom;
  view.y=240-(240-view.y)*next/view.zoom;
  view.zoom=next;
  if(next===1) Object.assign(view,{x:0,y:0});
  drawMap();
}
function resetMap(){Object.assign(view,{x:0,y:0,zoom:1});drawMap();}
function pause(){clearInterval(timer);timer=null;}
function restart(){
  pause();
  $('time-year').value=$('time-mode').value==='range'?years.at(-1):years[0];
  render();
}
function play(){
  pause();
  if($('time-mode').value==='range') $('time-mode').value='year';
  if(+$('time-year').value>=years.at(-1)) $('time-year').value=years[0];
  render();
  timer=setInterval(()=>{
    const next=years.find(year=>year>+$('time-year').value);
    if(!next){pause();return;}
    $('time-year').value=next;render();
  },Number($('time-speed').value));
}
function reset(){
  pause();
  for(const key of keys){filters[key]='';form.elements[key].value='';}
  $('map-mode').value='links';$('time-mode').value='range';$('time-year').value=years.at(-1);
  $('map-search').value='';selected='';detailGroup=null;Object.assign(view,{x:0,y:0,zoom:1});render();
}
function setupEvents() {
  form.addEventListener('change',event=>{if(keys.includes(event.target.name))setFilter(event.target.name,event.target.value);});
  const actions={'map-plus':()=>zoom(1.3),'map-minus':()=>zoom(1/1.3),'map-home':resetMap,
    'global-reset':reset,'time-play':play,'time-pause':pause,'time-reset':restart,'global-export':exportData};
  for(const [id,fn] of Object.entries(actions)) $(id).addEventListener('click',fn);
  $('map-search').addEventListener('input',find);
  $('map-mode').addEventListener('change',()=>{drawMap();url();});
  $('map-motion').addEventListener('change',drawMap);
  motion.addEventListener('change',drawMap);
  $('time-mode').addEventListener('change',()=>{pause();render();});
  $('time-speed').addEventListener('change',()=>{if(timer)play();});
  $('time-year').addEventListener('input',()=>{pause();if($('time-mode').value==='range')$('time-mode').value='year';render();});
  map.addEventListener('pointerdown',event=>{drag={x:event.clientX,y:event.clientY,moved:false};});
  map.addEventListener('pointermove',event=>{
    if(!drag||view.zoom===1)return;
    const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
    if(!drag.moved&&Math.hypot(dx,dy)<5)return;
    if(!drag.moved)map.setPointerCapture(event.pointerId);
    const scale=1000/map.getBoundingClientRect().width;
    view.x+=dx*scale;view.y+=dy*scale;
    drag={x:event.clientX,y:event.clientY,moved:true};transform();
  });
  map.addEventListener('pointerup',()=>{
    if(drag?.moved&&$('map-mode').value==='institutions')drawMap();
    setTimeout(()=>{drag=null;},0);
  });
  map.addEventListener('pointercancel',()=>{drag=null;});
  map.addEventListener('keydown',event=>{
    const arrows={ArrowLeft:[25,0],ArrowRight:[-25,0],ArrowUp:[0,25],ArrowDown:[0,-25]};
    if(arrows[event.key]) {
      event.preventDefault();view.x+=arrows[event.key][0];view.y+=arrows[event.key][1];transform();
    } else if(event.key==='+'||event.key==='-') {
      event.preventDefault();zoom(event.key==='+'?1.3:1/1.3);
    }
  });
}
async function read(path){
  const response=await fetch(path);
  if(!response.ok)throw Error('HTTP '+response.status);
  return response.json();
}
window.addEventListener('ineo:language',event=>{
  lang=event.detail.lang;translated();
  if(data&&years){setupFilters();render();}
});
async function init() {
  translated();
  try {
    const [snapshot,geometry]=await Promise.all([read('content/global.json'),read('assets/global/world.json')]);
    if(snapshot.schemaVersion!==1||geometry.schemaVersion!==1||!snapshot.rows?.length)throw Error('Unknown schema');
    snapshot.people=await withCurrentRoster(snapshot.people);
    data=snapshot;world=geometry;
    for(const feature of world.features)feature.path=boundary(feature);
    geo=Object.fromEntries(world.features.filter(feature=>feature.code).map(feature=>[feature.code,feature]));
    people=new Map(data.people.map(person=>[person.id,person]));
    years=distinct(data.rows.map(row=>row.year)).sort((a,b)=>a-b);
    first=new Map();
    for(const year of years) for(const row of data.rows.filter(row=>row.year===year)) for(const key of Object.keys(row.countries)) if(!first.has(key))first.set(key,year);
    $('time-year').min=years[0];$('time-year').max=years.at(-1);
    $('time-year').value=years.includes(Number(params.get('year')))?params.get('year'):years.at(-1);
    if(['links','heat','institutions'].includes(params.get('mode'))) $('map-mode').value=params.get('mode');
    if(['year','cumulative'].includes(params.get('time'))) $('time-mode').value=params.get('time');
    $('map-motion').checked=!motion.matches;
    setupFilters();setupEvents();render();
  }catch(error){console.error(error);$('global-status').textContent=t('failure');}
}
init();
