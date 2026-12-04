# INEO network directory: editorial maintenance

The network map and directory on `index.html#rede` use `content/network.json`.
This source is independent of `content/researchers.json`, which holds the small
OpenAlex lookup cohort. Updating the map must **not** update the automated
publication search or assign any papers to the INEO network.

## Current data

On 2026-11-28, Filipe supplied a table with 103 researchers across eight hubs:
Campinas (8), North/Northeast/Central-West (15), Paraná (14), Presidente
Prudente (12), Rio-Minas (12), São Carlos (17), Santa Catarina (10), and
São Paulo (15). The records represent 25 distinct institution labels after
normalization. Institutional review of affiliations, hub membership and
names is still pending. The interface states that qualification.

On 2026-12-04, Filipe confirmed Alexandre Marletta’s move from Rio-Minas to
North/Northeast/Central-West. The updated counts are 11 and 16, respectively.

The submitted table also includes email addresses. **Email addresses are
deliberately excluded from the public JSON**; names, institution labels,
two-letter affiliation state codes and hub IDs are the only public person fields.
Do not add ORCIDs or email addresses to this dataset without a separate scope
and publication decision.

## Updating the roster

The format is documented in `scripts/import-network-roster.mjs`. To replace
the public directory with a new private Markdown table of the same column order:

```bash
node scripts/import-network-roster.mjs /path/to/private-roster.md content/network.json
node scripts/validate.mjs
```

Check the reported counts, full names and institution abbreviations before
publishing. Update the expected counts in `scripts/validate.mjs` when the
editorially approved roster changes. Review any different state of affiliation
and hub assignment **with the responsible INEO team** rather than assuming it
is an error. A hub can include researchers employed in a different state.

## Map geography

The map retains the 27-state SVG and illustrative city coordinates. Selected
hubs highlight their nominal geographic areas; markers are city reference
points, **not verified department locations**. Adjust the eight entries in
`regionNames` and the corresponding `networkMapRegions` in `app.js` together.
The North/Northeast/Central-West selector currently highlights PI, TO, MT and
BA, states represented in the supplied roster. This should not be understood
as an assertion that other states are excluded from the institute.

Keep PT/EN keys synchronized and test the network search, researcher counts,
state highlights, São Paulo region overlap and mobile panel. The map interaction
and contact-free directory must work even when OpenAlex is unavailable.
