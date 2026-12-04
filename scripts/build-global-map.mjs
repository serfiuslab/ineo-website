import fs from 'node:fs/promises';
const geo=JSON.parse(await fs.readFile(process.argv[2], 'utf8'));
const extra=process.argv[3] ? JSON.parse(await fs.readFile(process.argv[3], 'utf8')) : {features:[]};
const existing=new Set(geo.features.map(feature=>feature.properties.ISO_A2_EH));
geo.features.push(...extra.features.filter(feature=>/^[A-Z]{2}$/.test(feature.properties.ISO_A2_EH)&&!existing.has(feature.properties.ISO_A2_EH)));
const features=geo.features.filter(feature=>feature.properties.CONTINENT!=='Antarctica').map(({properties:p,geometry:g})=>{
  const code=p.ISO_A2_EH;
  const polygons=g.type==='Polygon'?[g.coordinates]:g.coordinates;
  return {code:/^[A-Z]{2}$/.test(code)?code:null,continent:p.CONTINENT,point:[p.LABEL_X,p.LABEL_Y],
    polygons:polygons.map(poly=>poly.map(ring=>ring.map(([x,y])=>[+x.toFixed(3),+y.toFixed(3)])))};
});
await fs.writeFile('assets/global/world.json',JSON.stringify({schemaVersion:1,source:'Natural Earth Admin 0 countries, 1:110m with 1:50m supplements',features})+'\n');
