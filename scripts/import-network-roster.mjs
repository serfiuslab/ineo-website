/**
 * Import a researcher table shared by the editorial team as Markdown.
 * The supplied table may contain personal email addresses. Emails are deliberately
 * discarded: the published network directory lists names, affiliations and hubs.
 *
 * Usage: node scripts/import-network-roster.mjs input.md content/network.json
 */
import fs from 'node:fs';
import path from 'node:path';

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  console.error('Usage: node scripts/import-network-roster.mjs input.md content/network.json');
  process.exit(1);
}

const hubIds = {
  Campinas: 'campinas',
  'N/NE/CO': 'north',
  Paraná: 'parana',
  'Presidente Prudente': 'prudente',
  'Rio/Minas': 'rio-minas',
  'Santa Catarina': 'santa-catarina',
  'São Carlos': 'sao-carlos',
  'São Paulo': 'sao-paulo'
};

function shortenInstitution(raw) {
  const label = raw.replaceAll('\\_', '_').trim();
  if (/LNNano\s*\/\s*CNPEM/i.test(label)) return 'LNNano/CNPEM';
  if (/^Embrapa/i.test(label)) return 'Embrapa';
  if (/^PUC[ -]?Rio/i.test(label)) return 'PUC-Rio';
  if (/^IFSC\s*\/\s*USP/i.test(label)) return 'USP';
  const known = ['UNICAMP', 'UFSCar', 'UNIFESP', 'UFPI', 'UFNT', 'UFMT', 'UFBA',
    'UTFPR', 'UEPG', 'UEL', 'UFPR', 'UNESP', 'UFU', 'UFJF', 'UFSJ', 'UFOP',
    'UFLA', 'UFSC', 'USP', 'IFSP', 'UFTM', 'CTI'];
  return known.find(name => label.toLowerCase().startsWith(name.toLowerCase())) ?? label.split(/\s+-\s+/)[0];
}

function cleanName(value) {
  const name = value.normalize('NFC').replace(/\s+/g, ' ').trim();
  // Correct formatting only when supplied entirely in capitals; don't guess identities.
  if (name === name.toLocaleUpperCase('pt-BR')) {
    return name.toLocaleLowerCase('pt-BR').replace(/\b[\p{L}]/gu, letter => letter.toLocaleUpperCase('pt-BR'));
  }
  return name;
}

const rows = fs.readFileSync(inputPath, 'utf8').split(/\r?\n/)
  .filter(line => line.startsWith('| ') && !line.includes('---') && !line.includes('**Nome completo**'))
  .map(line => line.split('|').slice(1, -1).map(value => value.trim()));

const people = rows.map((row, index) => {
  if (row.length !== 5) throw new Error(`Row ${index + 1} must have five columns`);
  const [name, ignoredEmail, state, institution, hub] = row;
  void ignoredEmail;
  const stateCode = state.match(/^([A-Z]{2})\s*-/)?.[1];
  if (!hubIds[hub] || !stateCode) throw new Error(`Unrecognized hub or state for ${name}`);
  return { name: cleanName(name), institution: shortenInstitution(institution), state: stateCode, hub: hubIds[hub] };
});

const uniqueNames = new Set(people.map(person => person.name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()));
if (uniqueNames.size !== people.length) throw new Error('Duplicate researcher names; review the supplied table');

const data = {
  schemaVersion: 1,
  received: '2026-11-28',
  sourceStatus: 'user-supplied roster; affiliations and hubs awaiting institutional review',
  researchers: people
};
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(data, null, 2) + '\n');

const totals = Object.fromEntries(Object.entries(hubIds).map(([label, id]) => [label, people.filter(person => person.hub === id).length]));
console.log(`Imported ${people.length} researcher records across ${Object.keys(hubIds).length} hubs. No contact details were retained.`);
console.log(totals);
