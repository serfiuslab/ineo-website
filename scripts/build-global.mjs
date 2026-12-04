import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { normalizeWorks } from '../observatorio-dados.js';
import { classify, workKey } from '../global-data.js';
const read=async path=>JSON.parse(await fs.readFile(path,'utf8'));
const catalogue=await read(process.argv[2]||'dist/content/openalex.json');
if(catalogue.schemaVersion!==1||!catalogue.publications?.length||catalogue.source!=='OpenAlex') throw Error('Invalid OpenAlex catalogue');
const [roster,registry]=await Promise.all([read('content/network.json'),read('content/researchers.json')]);
const orcids=new Map(registry.researchers.map(person=>[person.name,person.orcid]));
const profiles=new Map(catalogue.researchers.map(person=>[person.orcid,person.openalexId]));
const people=roster.researchers.map((person,index)=>{
  const orcid=orcids.get(person.name)??null;
  return {...person,orcid:orcid,id:orcid??`pending-${index+1}`,profile:profiles.get(orcid)??null};
});
const data={people,periodStart:catalogue.periodStart,works:normalizeWorks(catalogue.publications,new Set(orcids.values()))};
const output=process.argv[3]||'dist/content';
const cachePath=process.env.INEO_GLOBAL_CACHE||path.join(os.tmpdir(),'ineo-global-institutions-v1.json');
const seedFile=process.env.INEO_GLOBAL_PREVIOUS||'content/global.json';
const seed=await read(seedFile);
const cache=Object.fromEntries(Object.entries(seed.institutions??{}).filter(([,item])=>item.point));
try { Object.assign(cache,await read(cachePath)); } catch(error) { if(error.code!=='ENOENT') throw error; }
const maxCalls=Number(process.env.INEO_GLOBAL_MAX_REQUESTS||100);
let calls=0;
function short(id) { return id.split('/').at(-1); }
async function request(resource,params={}) {
  const url=new URL(resource,'https://api.openalex.org/');
  for(const [key,value] of Object.entries(params)) url.searchParams.set(key,String(value));
  for(let tryNo=0;tryNo<3;tryNo++) {
    if(++calls>maxCalls) throw Error('Local OpenAlex request budget exceeded');
    const response=await fetch(url,{signal:AbortSignal.timeout(25000),headers:process.env.OPENALEX_API_KEY?{Authorization:'Bearer '+process.env.OPENALEX_API_KEY}:{}});
    if(response.status===404) return null;
    if(response.ok) return response.json();
    if(![429,500,502,503,504].includes(response.status)||tryNo===2) throw Error('OpenAlex HTTP '+response.status);
    const delay=Number(response.headers.get('Retry-After'))||2**tryNo;
    await new Promise(resolve=>setTimeout(resolve,Math.min(30,delay)*1000));
  }
}
async function batches(kind,ids,select) {
  const output=new Map();
  for(let pos=0;pos<ids.length;pos+=50) {
    const batch=ids.slice(pos,pos+50);
    const page=await request(kind,{filter:'openalex:'+batch.map(short).join('|'),per_page:batch.length,select});
    if(!Array.isArray(page?.results)) throw Error('Invalid OpenAlex batch');
    for(const item of page.results) output.set(item.id,item);
  }
  return output;
}
const works=[...new Map(data.works.map(work=>[workKey(work),work])).values()];
const raw=await batches('works',[...new Set(works.map(work=>work.id).filter(id=>/^https:\/\/openalex.org\/W\d+$/.test(id)))],
  'id,authorships,cited_by_count,open_access,primary_topic,topics');
const rows=[], details={}, institutions={};
for(const work of works) {
  const key=workKey(work);
  let record=raw.get(work.id);
  let completed=false;
  if(record?.authorships?.length>=100||record?.is_authors_truncated) {
    const full=await request('works/'+short(work.id));
    if(full?.authorships?.length) {
      record=full;
      completed=!full.is_authors_truncated && full.authorships.length>100;
    }
  }
  const relation=classify(record,data.people,completed);
  for(const institution of relation.institutions) institutions[institution.id]=institution;
  rows.push({key,id:work.id,year:work.year,people:relation.people,members:[...new Set([...relation.people,...work.authors])],countries:relation.countries,
    status:relation.status,incomplete:relation.incomplete,topics:[...new Set([...work.topics,...(record?.topics??[]).map(topic=>topic.display_name).filter(Boolean)])],citations:record?.cited_by_count??work.extra?.citations??null,
    open:record?.open_access?.is_oa??(work.oa==null?null:work.oa==='open'),oa:record?.open_access?.oa_status??work.extra?.status??work.oa??null});
  details[key]={title:work.title,doi:work.doi,journal:work.journal,authors:record?.authorships?.length?record.authorships.map(author=>author.author?.display_name).filter(Boolean):[]};
}
if(!rows.some(row=>row.status==='international')) throw Error('No international records found; snapshot preserved');
const missing=Object.keys(institutions).filter(id=>!Object.hasOwn(cache,id));
const location=await batches('institutions',missing,'id,display_name,ror,country_code,geo');
for(const id of missing) {
  const item=location.get(id);
  if(!item) continue;
  cache[id]={name:item.display_name,ror:item.ror,country:item.country_code,
    point:Number.isFinite(item.geo?.longitude)&&Number.isFinite(item.geo?.latitude)?[item.geo.longitude,item.geo.latitude]:null};
}
for(const [id,institution] of Object.entries(institutions)) {
  if(cache[id]?.country===institution.country) Object.assign(institution,cache[id]);
}
const syncedAt=new Date().toISOString();
const snapshot={schemaVersion:1,syncedAt,periodStart:data.periodStart,rosterSize:data.people.length,
  consulted:data.people.filter(person=>person.profile).map(person=>person.id), people:data.people, rows,institutions,
  metadata:{worksFound:raw.size,withGeography:Object.values(institutions).filter(item=>item.point).length}};
await fs.mkdir(output,{recursive:true});
const detailPath=path.join(output,'global-publications.json');
const globalPath=path.join(output,'global.json');
await fs.writeFile(detailPath+'.tmp',JSON.stringify({schemaVersion:1,syncedAt,works:details})+'\n');
await fs.writeFile(globalPath+'.tmp',JSON.stringify(snapshot)+'\n');
await fs.writeFile(cachePath+'.tmp',JSON.stringify(cache)+'\n');
await fs.rename(cachePath+'.tmp',cachePath);
let previousDetails;
try { previousDetails=await fs.readFile(detailPath); } catch(error) { if(error.code!=='ENOENT') throw error; }
await fs.rename(detailPath+'.tmp',detailPath);
try {
  await fs.rename(globalPath+'.tmp',globalPath);
} catch(error) {
  if(previousDetails) {
    await fs.writeFile(detailPath+'.tmp',previousDetails);
    await fs.rename(detailPath+'.tmp',detailPath);
  } else {
    await fs.unlink(detailPath);
  }
  throw error;
}
console.log(JSON.stringify({calls,works:rows.length,countries:new Set(rows.flatMap(row=>Object.keys(row.countries))).size,institutions:Object.keys(institutions).length,...snapshot.metadata}));
