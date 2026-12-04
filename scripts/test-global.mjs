import assert from 'node:assert/strict';
import fs from 'node:fs';
import {classify,filterGlobal,summarize,workKey} from '../global-data.js';
import {copy} from '../global-copy.js';
const read=path=>JSON.parse(fs.readFileSync(new URL('../'+path,import.meta.url)));
const text=path=>fs.readFileSync(new URL('../'+path,import.meta.url),'utf8');
const id=(kind,num)=>'https://openalex.org/'+kind+num;
const people=[
  {id:'orcid-a',orcid:'0000-0000-0000-0001',profile:id('A',1),hub:'north',institution:'UFU'},
  {id:'orcid-b',orcid:'0000-0000-0000-0002',profile:id('A',2),hub:'north',institution:'UFU'},
  {id:'pending',name:'Similar name',hub:'north',institution:'UFU'}
];
const institution=(num,country)=>({id:id('I',num),country_code:country,display_name:'I'+num});
const author=(num,countries,institutions,orcid)=>({author:{id:num?id('A',num):null,orcid},countries,institutions});
const local=author(1,['FR'],[institution(1,'FR')]);
const abroad=author(3,['gb','FR','FR','BR'],[institution(2,'GB'),institution(3,'FR'),institution(3,'FR')]);
const result=classify({authorships:[local,abroad,author(null,['FR'],[], 'https://orcid.org/0000-0000-0000-0002')]},people);
assert.equal(result.status,'international');
assert.deepEqual(result.people,['orcid-a','orcid-b']);
assert.deepEqual(result.countries,{GB:[id('I',2)],FR:[id('I',3)]});
assert.equal(result.institutions.length,2);
assert.equal(classify({authorships:[local]},people).status,'noObserved');
assert.equal(classify({authorships:[local,author(null,['GB'],[])]},people).status,'unknown');
assert.equal(classify({authorships:[local,author(8,[],[])]},people).status,'unknown');
assert.equal(classify({authorships:[abroad]},people).status,'unknown');
assert.equal(classify({authorships:[local],is_authors_truncated:true},people).status,'unknown');
assert.equal(classify({authorships:Array(100).fill(local)},people).incomplete,true);
assert.equal(classify({authorships:[local],is_authors_truncated:true},people,true).incomplete,false);
const row={key:'10.1234/x',doi:'10.1234/x',id:id('W',1),year:2025,countries:result.countries,people:result.people,status:result.status,open:true,citations:12,topics:['Materials'],oa:'gold'};
const unknown={...row,key:id('W',2),doi:null,id:id('W',2),year:2026,status:'unknown',countries:{},open:null,citations:null};
const geography={GB:{continent:'Europe'},FR:{continent:'Europe'}};
const rates=summarize([row,{...row,id:id('W',3),doi:'https://doi.org/10.1234/X'},unknown],geography);
assert.equal(rates.rate,.5);
assert.equal(rates.unknown,1);
assert.equal(rates.people.size,2);
assert.equal(rates.continents.get('Europe').length,1);
assert.equal(rates.citations,12);
assert.equal(rates.open,1);
assert.equal(summarize([],geography).open,null);
assert.equal(filterGlobal([row,unknown],people,geography,{from:'2026'}).length,1);
assert.deepEqual(filterGlobal([row,unknown],people,geography,{continent:'Europe',country:'GB',researcher:'orcid-b'})[0].countries,{GB:[id('I',2)]});
assert.equal(filterGlobal([row],people,geography,{affiliation:'UFU',hub:'north',oa:'gold',topic:'Materials'}).length,1);
assert.equal(filterGlobal([row],people,geography,{researcher:'pending'}).length,0);

const data=read('content/global.json'), books=read('content/global-publications.json'), map=read('assets/global/world.json'), phase=read('content/observatorio.json');
assert.equal(data.schemaVersion,1);
assert.equal(data.syncedAt,books.syncedAt);
assert.equal(data.periodStart,phase.periodStart);
assert.deepEqual(new Set(data.rows.map(row=>row.key)),new Set(phase.works.map(workKey)));
const geo=Object.fromEntries(map.features.filter(f=>f.code).map(f=>[f.code,f]));
const summary=summarize(data.rows,geo);
for(const [code,rows] of summary.countries) {
  assert.ok(code!=='BR'&&geo[code]?.point,code);
  for(const row of rows) {
    assert.ok(row.people.length&&row.status==='international');
    assert.ok(books.works[row.key]?.title);
    for(const id of row.countries[code]) assert.equal(data.institutions[id].country,code);
  }
}
for(const institution of Object.values(data.institutions)) if(institution.point) assert.ok(Math.abs(institution.point[0])<=180&&Math.abs(institution.point[1])<=90);
const global=text('ineo-global.html'), publications=text('publicacoes.html');
assert.ok(publications.indexOf('href="observatorio.html"')<publications.indexOf('href="ineo-global.html"'));
assert.ok(!global.match(/desktop-nav[^]*?<\/nav>/)?.[0].includes('href="ineo-global.html"'));
assert.ok(global.includes('href="publicacoes.html"'));
assert.ok(global.includes('href="observatorio.html"'));
assert.ok(text('observatorio.html').includes('href="ineo-global.html"'));
for(const [,key] of global.matchAll(/data-global="([^"]+)"/g)) assert.ok(copy[key]?.every(Boolean),key);
console.log(`INEO Global: ${summary.international.length} of ${summary.unique.length} works, ${summary.countries.size} destinations, ${summary.unknown} indeterminate; fixtures and snapshot assertions passed.`);
