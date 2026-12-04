export const workKey = work => work.key || work.doi?.trim().toLowerCase().replace(/^https?:\/\/(?:dx\.)?doi\.org\//,'') || work.id;
const code = value => /^[A-Z]{2}$/.test(String(value ?? '').toUpperCase()) ? value.toUpperCase() : '';
const persistent = (value,kind) => new RegExp('^https://openalex\\.org/'+kind+'\\d+$').test(value ?? '') ? value : '';
const orcidKey = value => typeof value==='string' ? value.replace(/^https:\/\/orcid\.org\//i,'').toUpperCase() : '';

export function classify(raw, people, completed=false) {
  const authorships = raw?.authorships ?? [];
  const ids=new Map(people.flatMap(person=>[[orcidKey(person.orcid),person.id],[persistent(person.profile,'A'),person.id]].filter(([key])=>key)));
  const local = new Set(), destinations=new Map();
  let incomplete = !authorships.length || (!completed && Boolean(raw?.is_authors_truncated || authorships.length>=100));
  for(const entry of authorships) {
    const author=entry.author ?? {};
    const networkId=ids.get(orcidKey(author.orcid)) ?? ids.get(persistent(author.id,'A'));
    if(networkId) { local.add(networkId); continue; }
    if(!persistent(author.id,'A') && !/^\d{4}-\d{4}-\d{4}-[\dX]{4}$/.test(orcidKey(author.orcid))) { incomplete=true; continue; }
    const institutions=(entry.institutions ?? []).filter(item=>code(item.country_code));
    const countries=new Set([...(entry.countries ?? []).map(code),...institutions.map(item=>code(item.country_code))].filter(Boolean));
    if(!countries.size) incomplete=true;
    for(const country of countries) {
      if(country==='BR') continue;
      if(!destinations.has(country)) destinations.set(country,new Map());
      for(const institution of institutions) {
        if(code(institution.country_code)!==country || !persistent(institution.id,'I')) continue;
        destinations.get(country).set(institution.id,{id:institution.id,name:institution.display_name,country,ror:institution.ror ?? null});
      }
    }
  }
  if(!local.size) return {people:[],countries:{},institutions:[],status:'unknown',incomplete:true};
  const countries=Object.fromEntries([...destinations].map(([key,values])=>[key,[...values.keys()]]));
  return {people:[...local],countries,institutions:[...destinations.values()].flatMap(items=>[...items.values()]),
    status:destinations.size?'international':incomplete?'unknown':'noObserved',incomplete};
}

export function filterGlobal(rows,people,geography,filters) {
  const roster=new Map(people.map(person=>[person.id,person]));
  const {from,to,country,continent,institution,researcher,affiliation,hub,topic,oa}=filters;
  return rows.flatMap(row=>{
    if((from && row.year<+from)||(to && row.year>+to)||(topic && !row.topics.includes(topic))||
      (oa && (oa==='open' ? row.open!==true : (row.oa ?? 'unknown')!==oa))) return [];
    const members=row.members?.length ? row.members : row.people;
    if((researcher||affiliation||hub) && !members.some(id=>{
      const person=roster.get(id);
      return person && (!researcher||id===researcher) && (!affiliation||person.institution===affiliation) && (!hub||person.hub===hub);
    })) return [];
    if(!country&&!continent&&!institution) return [row];
    const countries=Object.fromEntries(Object.entries(row.countries).filter(([key,ids])=>
      (!country||key===country)&&(!continent||(geography[key]?.continent||'Unknown')===continent)&&(!institution||ids.includes(institution)))
      .map(([key,ids])=>[key,institution?ids.filter(id=>id===institution):ids]));
    return Object.keys(countries).length?[{...row,countries}]:[];
  });
}

export function summarize(rows, geography) {
  const unique=[...new Map(rows.map(row=>[workKey(row),row])).values()];
  const international=unique.filter(row=>Object.keys(row.countries).length);
  const unknown=unique.filter(row=>row.status==='unknown').length;
  const countries=new Map(),institutions=new Map(),continents=new Map();
  const people=new Set();
  const add=(items,key,row)=>{if(!items.has(key)) items.set(key,[]);items.get(key).push(row);};
  for(const row of international) {
    row.people.forEach(id=>people.add(id));
    const destinations=Object.entries(row.countries);
    destinations.forEach(([key])=>add(countries,key,row));
    new Set(destinations.flatMap(([,ids])=>ids)).forEach(id=>add(institutions,id,row));
    new Set(destinations.map(([key])=>geography[key]?.continent||'Unknown')).forEach(key=>add(continents,key,row));
  }
  const knownOA=international.filter(row=>typeof row.open==='boolean');
  const cited=international.filter(row=>Number.isFinite(row.citations));
  return {unique,international,unknown,countries,institutions,continents,people,knownOA:knownOA.length,cited:cited.length,
    rate:unique.length?international.length/unique.length:null,
    open:knownOA.length?knownOA.filter(row=>row.open).length/knownOA.length:null,
    citations:cited.length?cited.reduce((sum,row)=>sum+row.citations,0):null};
}
