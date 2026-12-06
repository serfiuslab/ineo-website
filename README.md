# INEO Website

Prototype of the bilingual portal for the **Instituto Nacional de Eletrônica Orgânica e Sustentável** (INEO).

## Principles

- **White-first visual identity:** generous white space, dark blue hierarchy, and blue/green accents matching the official INEO logo.
- **Science starts on the homepage:** three interactive scientific explanations, with a motion control and support for reduced-motion preferences.
- **Bilingual by design:** Portuguese and English share the same content structure and URL. The chosen language is saved locally.
- **Renewed research programme:** four strategic application areas (energy, health, agriculture and sustainable electronics), cross-cutting modelling/AI, seven geographic hubs and an external link to the earlier archive.
- **OpenAlex publication discovery:** a daily refreshed catalogue of articles and reviews published **on or after May 1, 2025** by 101 researchers with user-supplied ORCIDs; two of the 103 listed network researchers still lack a confirmed ORCID. Automated candidates are clearly distinct from verified INEO project output.
- **Historical publication trends:** an animated, selectable annual/cumulative chart since 2000 for the same ORCID cohort, with documented IMMP/INEO transition markers. It is not a count of verified project outputs and does not expand the detailed publication catalogue.
- **Easy team maintenance:** no frameworks, package installation, external backend or build step required for local development.
- **Preserved institutional memory:** a bilingual history page with archival text, interactive explanations and references, a concise 12-photo overview spanning the IMMP in 2002 through INEO 2026, and standalone photo albums for the 2023 and 2024 meetings (302 and 68 photos).
- **Annual meeting:** top navigation and a dedicated landing page linking to the 2026 Workshop proceedings on Even3; this is not a registration link.
- **Virtual Laboratory:** a standalone bilingual educational page with four qualitative experiments that connect molecular orbitals, physics, materials and applications. Intended for curious learners, secondary-school classes and future INEO educational activities.
- **Institutional contact:** the old INEO website's publicly listed email and YouTube channel are referenced discreetly in every page footer; other social accounts await institutional verification.

## Run locally

In this directory:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. A local HTTP server is recommended because publications are fetched from a JSON file.

## GitHub Pages

This repository includes `.github/workflows/pages.yml`, which prepares and publishes the static site when changes are pushed to the `main` branch, when manually dispatched, and on a daily schedule (07:25 UTC, 04:25 São Paulo).

On GitHub, open **Settings → Pages → Build and deployment → Source → GitHub Actions**.

GitHub Pages availability for private repositories depends on the GitHub plan and repository settings. Keep the repository private during development if desired, and verify eligibility before enabling public publication.

The public project URL is <https://serfiuslab.github.io/ineo-website/>. Deployment is verified through the GitHub Actions workflow.

## Additional pages

- `historia.html`: historical account of organic electronics and the INEO network. The Portuguese and English paragraphs live in `history.js`, together with an interactive timeline and conceptual conducting-polymer illustration.
- **Scientific timeline maintenance:** `scientificMilestones` in `history.js` now contains 13 globally significant discoveries from 1977 to 2021. Each entry includes a year, one of seven SVG scene names (`polymer`, `solar`, `oled`, `transistor`, `print`, `flex`, `bio`), an original scholarly/institutional source URL and matched PT/EN `title`, `desc`, `why`, `impact`, `visual` fields. Add source-verified milestones in chronological order and update the expected count in `scripts/validate.mjs`. The seven schematic animations live in `historia.html` and `subpages.css`; maintain reduced-motion, mobile horizontal scroll, keyboard tab behavior and play/pause controls. The milestone library covers global organic-electronics history, **not verified INEO output**.
- The final **INEO em Movimento** portion of `historia.html` links the old news archive, 2024 conference, workshops, short courses, innovation mentions and the institution's original video. These are historical references, not current activities or corporate endorsements. Edit the bilingual labels in `app.js`.
- `galeria.html`: concise 12-photo photographic archive, arranged newest first: three 2026 meeting photos, one supplied 2024 group photo, two representative 2023 photos, the IMMP 2002 and INEO Workshop 2010 group photos extracted from Filipe's PDFs, and four additional archival carousel captures. The six 2023 Workshop photographs previously displayed on the landing page remain in `assets/gallery/`, even though the new 2023 album link replaces them in the overview. The 2010 PDF itself identifies the event as **29–31 March 2010, Nazaré Paulista, SP**; Filipe confirmed that the 2002 photo belongs to an **IMMP meeting**, not an INEO meeting. The new supplied pictures are high-resolution originals or direct PDF image extractions; the other historical images are preservation copies from the former public site, **not original camera files**. Do not infer people or unverified locations.
  To maintain the **main gallery**, place a supported image in `assets/gallery/`, add one object to `galleryPhotos` in `gallery.js` with `src`, `group` (`recent`, `annual2024`, `workshop` or `archive`), and matching `pt`/`en` captions. New year-specific groups need a matching section in `galeria.html`, a `galleryGrids` entry in `gallery.js`, and translation keys in `app.js`. Update expected counts in `scripts/validate.mjs` and bump the gallery script's version query string when releasing. Do not display the same photo twice; the supplied `2026.webp` repeated the group photograph already present as `encontro-ineo-2026-03.webp` and was not added again.
- `galeria-2023.html`: **302 individually viewable photos** from Filipe's `INEO_2023_Web.zip`, optimized to metadata-stripped 1200-pixel WebP copies (about 22 MB total, versus 56 MB of supplied JPEGs). For efficient bulk publication, images are stored as **19 small binary packs** in `assets/gallery/album-packs/2023/`, with original filenames, pack indexes and byte ranges in `content/gallery-albums/2023.json`. The shared `album.js` retrieves only the packs needed to display **30 thumbnails at a time**, reconstructing individual WebP images in browser memory. Visitors can navigate the whole album in a keyboard-accessible lightbox and download each photo under its original filename. Per-photo captions are intentionally omitted by Filipe's request; only generic accessible photo numbering remains. The main gallery links directly to the album. The user-supplied original ZIP is not committed to the public repository.

- `galeria-2024.html`: 68 photographs from the 2024 meeting, in eight WebP packs (8,927,826 bytes), using the same bilingual viewer and manifest format as 2023. The main gallery retains one representative group photo and links to the full album.
- `galeria-2026.html`: 399 photographs from the 2026 meeting, using the shared WebP pack viewer. The main gallery retains three 2026 previews, including the group photograph also present in the source ZIP as `IMG_5298.jpg`. That file is omitted from the album to avoid displaying the same photograph twice.

### Add future meeting albums (2026, etc.)

1. Inspect the ZIP for safe image filenames, valid dimensions and duplicate content before processing. Keep the uploaded original outside the public repository.
2. Export browser-friendly WebP copies to a **temporary working directory outside the repository**, e.g. `magick mogrify -format webp -path /tmp/ineo-2024-web -resize '1200x1200>' -strip -quality 83 /path/to/source/*.jpg` after creating the output directory. The temporary WebP copies retain the original basenames.
3. Run `node scripts/build-gallery-album.mjs 2024 /tmp/ineo-2024-web` to create small binary image packs and `content/gallery-albums/2024.json`. The script refuses to overwrite an existing nonempty pack directory, so repeated updates require explicit review. Commit only the packs and manifest, not the temporary WebP source or ZIP.
4. Create `galeria-2024.html` following the 2023 page, changing `data-album-year`, title, lead and translations; keep using shared `album.js`. Link it from the relevant year section in `galeria.html` and decide how many previews to retain in `gallery.js`.
5. Add corresponding PT/EN keys in `app.js`, update `scripts/validate.mjs` for the new year and count, then run tests. GitHub Pages already copies all root `.html`, `.js`, `assets/` and `content/` paths into its published artifact.
- `encontro.html`: **Encontro INEO Anual** landing page linking to the [INEO Workshop 2026 proceedings on Even3](https://www.even3.com.br/anais/workshop-do-ineo-2026/). Proceedings are not the same as future event registration; add a separate registration CTA only when officially confirmed.
- `laboratorio.html`: interactive **Virtual Laboratory**, reachable from the homepage Research section and footer. `laboratorio.css` contains its white/blue/green responsive layout; `laboratorio.js` contains the bilingual teaching copy, control handling and illustrative models. No external APIs or libraries are required. The experiments are:
  1. **OLED:** independent applied-voltage, emitter-color and contact-energy-alignment controls. Blue/green/red emitters use schematic photon energies inferred from their display wavelengths, while independently selected illustrative injection barriers shift the optical response curve. A comparison graph shows all three emitters and highlights the selected material, with a voltage cursor. The material and electrodes are deliberately **not** assigned real chemical or work-function values: numerical turn-on thresholds are teaching assumptions, not a universal rule such as `qV = E_photon`. Charge-injection activity can begin before modeled visible emission. At zero bias the figure shows no emission or carriers.
  2. **Organic solar cell:** relative illumination and charge-collection controls; external-signal illustration.
  3. **Biosensor:** target concentration and matching/nonmatching recognition; schematic molecular binding and saturating response curve in arbitrary units.
  4. **Orbital conjugation:** adjustable sp²-chain length, projected cis/trans backbone geometry, a saturated sp³-site interruption and fragment torsion. SVG p orbitals have blue/green opposite-phase lobes, σ hybrid lobes are shown in a tetrahedral projection at the sp³ site, and highlighted paths illustrate relative π-orbital overlap. A separate cis/trans C=C substituent inset distinguishes geometry, and a qualitative π/π* diagram changes with the illustrative conjugation index. Both cis and trans can sustain conjugation: the pedagogical score never changes **solely** because the cis/trans selector is changed. A central orthogonal twist reduces overlap between fragments without deleting their internal p-orbital continuity. An sp³ interruption removes the p-orbital pathway through that site. This is not a real orbital calculation, electronic gap, absorption spectrum or device-performance model.
  Each includes a hypothesis prompt, optional scientific explanation and reset. A user-toggle pauses animation, and the operating system's reduced-motion preference is respected. These are **not calibrated measurements, clinical diagnostics, predicted efficiencies or validated device performances**.

### Guided student investigations

Each of the four experiments includes a **scientist's notebook** below the challenge. A visitor can:

1. Write a hypothesis before experimenting.
2. Adjust sliders and selectors, then select **Record A**; adjust a parameter and select **Record B**. Either slot can be overwritten intentionally, and the independent snapshots preserve their original settings and model response.
3. Read the difference between B and A, including a methodological prompt if multiple variables changed.
4. Write a conclusion and download a `.txt` report containing the hypothesis, two scenarios, their illustrative outputs and the interpretation.

Everything runs locally in the browser. **Notes are session-only and disappear if the page reloads**; students should download the report to keep it. No form submission, server storage or INEO analytics is added. The numbers are normalized qualitative-model outputs, not real OLED brightness, solar-cell efficiency, sensor diagnostic accuracy or experimental data. The mobile layout leads with controls and a sticky live-response readout, before the larger schematic view, with touch-friendly sliders and single-column notebook cards.

The notebook markup is a single `<template id="lab-notebook-template">` inside `laboratorio.html`, instantiated once for each experiment by `initLabNotebooks()` in `laboratorio.js`. Add all new prompts to both `labTranslations` languages; use `data-lab-placeholder` for translated text-area placeholders. Use `node scripts/test-laboratorio.mjs` and `node scripts/validate.mjs` to check the implementation after edits.
- `subpages.css`: styling for these editorial pages, with the shared header and logo handled by `styles.css`.

The original historical text includes membership counts and references to the period ending in 2023. It is clearly marked as archival, not current. Bibliographic references are transcribed from the earlier website and may need normalization. The current institutional name is *Instituto Nacional de Eletrônica Orgânica e Sustentável*.

The header uses the original INEO logo asset without modifying the PNG. The crop and scale can be adjusted in the `.brand-crop` rules of `styles.css`; do not alter the original logo or clip its subtitle.

## OpenAlex automation and publication discovery

Filipe initially supplied 16 researchers, then expanded the search to **101 valid, unique ORCIDs** on November 28, 2026. This cohort was cross-checked against the 103-person network roster in `content/network.json`. The two remaining entries, **Helder Nunes da Cunha** and **Joao Mariz Guimaraes Neto**, are preserved in `content/researchers.json` under `pendingOrcids` and are not searched until their identities are verified. The network roster is user-supplied and awaits institutional review; the bibliography is **not proof of renewed-INEO funding or output**. To add a researcher, include their `name`, `institution`, `hub` and valid `orcid`, or place them in `pendingOrcids` if a confirmed ORCID is unavailable. Both categories must account for every person in the network roster.

The GitHub Actions workflow runs `scripts/sync-openalex.mjs` **every day**, on manual dispatch and on pushes to `main`. At build time, it looks up each ORCID in OpenAlex, retrieves the full paginated list of articles and reviews associated with that ORCID, deduplicates overlapping works by DOI (or OpenAlex work ID when no DOI exists), and writes `dist/content/openalex.json`. This file, rather than a live API request from the visitor's browser, powers the static catalogue. If the API refresh fails due to rate limits or another transient error, the workflow downloads and validates **the last published OpenAlex JSON** from GitHub Pages before deploying other site changes. It emits an Actions warning that the catalogue is stale. If the prior data is unavailable or incompatible, deployment stops, preserving the existing site; the empty source fixture is never deployed in its place. The workflow logs profile-level retrieval counts and overall totals when a refresh succeeds.

OpenAlex supports basic page-based pagination up to 10,000 results. The sync refuses to truncate a researcher beyond that limit. It has retry/backoff for `429` and transient server errors, and reports any author profile that OpenAlex cannot resolve.

The build can make occasional anonymous API requests without a key. **For a sustained production workflow, create a free OpenAlex key and store it in the GitHub repository as an Actions secret named `OPENALEX_API_KEY`** (Settings → Secrets and variables → Actions → New repository secret). The key is only injected into the GitHub Actions process, never embedded in HTML, browser JavaScript or published JSON. See the [current OpenAlex authentication guide](https://help.openalex.org/api/authentication/).

The visible catalogue groups results by publication year, descending, with title search, year and researcher filters, and a Load More control. **The date cutoff is May 1, 2025**, the planned start stated in the approved INEO proposal under CNPq 408449/2024-1 (submitted December 7, 2024). This is the planned project start, not an independently confirmed grant-contract date. The sync applies `from_publication_date:2025-05-01` to each OpenAlex works request and independently rejects older returned records. The browser also rejects out-of-period records as a precaution. An article published in 2025 without an exact publication date is excluded rather than assumed to be after May 1. To change the cutoff later, update the date constants in `scripts/sync-openalex.mjs` and `app.js`, the user-facing PT/EN copy, the placeholder JSON and the tests.

Every automated card is labeled as OpenAlex metadata, not an independently verified INEO result. A paper by a selected researcher is **not automatically INEO-funded** or a result of the renewed institute. OpenAlex metadata can contain errors and must be reviewed before being included in institutional reports. The historical research and publications remain accessible through the previous INEO archive.

The repository deliberately keeps the source `content/openalex.json` as an empty preview placeholder. The actual refreshed dataset is generated into `dist/` for each successful deployment, avoiding daily auto-commits or mixing unreviewed records into curated source material.

The same OpenAlex sync also retrieves historical articles and reviews from **2000-01-01** for an aggregate chart, with DOI/OpenAlex deduplication across the 101 ORCID profiles. The generated JSON contains `historicalTrend: {periodStart, total, years, selection}` and `coverage: {rosterTotal, queriedOrcids, pendingOrcids}`. Each year stores `year`, `count` and `cumulative`, including zero-count years; the current year is incomplete. The browser validates that cumulative totals equal the sum of annual counts. This historical visualization is intentionally broad and includes the selected researchers' work predating both IMMP and INEO: **do not describe it as network impact or INEO-funded output**. The main `publications` array remains limited to May 1, 2025 onward. With 101 profiles, monitor action duration and API quotas. OpenAlex currently allows about 1,000 unkeyed basic list requests per day; a free API key substantially increases the daily allowance. The GitHub Actions `OPENALEX_API_KEY` secret should be configured for reliable ongoing operation.

For local automated checks (which use deterministic mock OpenAlex responses rather than network access):

```bash
node scripts/test-openalex.mjs
node scripts/test-laboratorio.mjs
node scripts/validate.mjs
```

## Add individually verified INEO publications

Edit `content/publications.json`. Each verified record follows this structure:

```json
{
  "schemaVersion": 1,
  "lastReviewed": "2026-11-27",
  "publications": [
    {
      "title": "Example title — replace with a verified publication",
      "authors": ["First Author", "Second Author"],
      "year": 2026,
      "journal": "Journal title",
      "topic": "Organic devices",
      "doi": "10.0000/example",
      "verified": true
    }
  ]
}
```

The example above is documentation only: the curated catalogue starts empty. A manually curated record is rendered only when `verified` is `true`, the title is present and its publication date falls within the renewed project period. For records from 2025, editors must include `"date": "2025-MM-DD"` to establish that publication occurred on or after May 1; for 2026 onward the year suffices. These records remain separate from the automated OpenAlex candidates and take precedence when the same DOI appears in both sources.

Human review is required to determine a paper's relationship to INEO and any funding acknowledgment. The automated OpenAlex feed is displayed in an explicitly unverified researcher-output section, not entered into this reviewed register.

## Translation maintenance

All user-facing interface copy lives in `translations.pt` and `translations.en` in `app.js`. Add the same key to both languages when extending the site. Proper names and DOI metadata are not translated.

Script URLs in the four HTML entrypoints have a version query string. Change the version when releasing JavaScript changes to GitHub Pages, so browsers do not reuse an older cached translation or gallery script.

Long-form historical narratives are stored in matching `pt` and `en` sections inside `history.js`. Main-gallery captions likewise have PT/EN entries in `gallery.js`; full-year albums intentionally have no individual captions. The Virtual Laboratory's educational text is in matching `labTranslations.pt` and `.en` inside `laboratorio.js`; when adding a model or question, update both. Run the validation script to check page links, both translation dictionaries, historical sections, the 12 main-gallery images and the 302 bundled 2023 and 68 bundled 2024 album photos.

## Content status

This is a working **development prototype**, not a verified replacement of the INEO institutional record. Filipe provided the approved renewal proposal under the 2024 INCT call. Its four strategic research application areas and seven hubs inform the current descriptions. The submission's detailed personal and financial contents remain private and are not committed here. Leadership, current researcher rosters, participating-institution totals, award details and publication attribution still require editorial confirmation. Prior research-group output is not counted as newly funded INEO publications. Historical links are retained during migration.

Original INEO website: <https://sites.google.com/unesp.br/ineo2020/in%C3%ADcio>

## Accessibility

The project includes semantic landmarks, keyboard-operated tabs, visible focus, bilingual labels, responsive layout, live text updates, a skip link and a motion pause button. SVG scientific figures are explicitly marked as schematic and not experimental results.


## Scientific Observatory

`observatorio.html` uses the dated, versioned snapshot at `content/observatorio.json`. It covers the same detailed period as the publications catalogue and uses the annual cohort series back to 2000. Current roster institutions and hubs are counted in full per group, so a work may contribute to multiple groups. Geographic counts use the countries reported in each work's authorships. Works from OpenAlex are not institutionally verified outputs.

Refresh independently of the daily publications deployment by downloading the current OpenAlex catalogue from the public site's `content/openalex.json` and running `node scripts/build-observatorio.mjs /path/to/openalex.json --enrich`. The script fetches additional metadata locally and replaces the snapshot only after a successful build. The optional `OPENALEX_API_KEY` belongs in the process environment. Run `node scripts/validate.mjs` before publishing the updated snapshot.

## INEO Global

`ineo-global.html` is linked from Publications and shares OpenAlex catalogue data with the Scientific Observatory. The Pages workflow rebuilds its coauthorship snapshot after a successful catalogue refresh, using a local cache and the last validated public snapshot as a fallback. Run `node scripts/build-global.mjs /path/to/openalex.json /path/to/output` to regenerate it locally. The map uses Natural Earth Admin 0 geometry, documented with the data source in `assets/global/world.json`.

The module matches roster authors by ORCID or OpenAlex Author ID, and counts a foreign destination only when it belongs to an identified external coauthor on the work. The detailed period begins May 1, 2025. Incomplete affiliations may understate the observed rate, and works can count once per applicable destination in geographic categories. Coauthorship is bibliographic evidence. The module gives no indicator of formal collaboration agreements.

## Network news

The bilingual `noticias.html` page lists reviewed public-source coverage of researcher activities from May 1, 2025 onward. To add a story, confirm its date, the researchers' roles and the source, then update `content/news.json` with Portuguese and English titles and summaries. Use the exact roster names from `content/network.json` to link a story to its hubs and institutions. Numbered newsletters that mention INEO researchers are available under Institutional newsletters. The page exports reviewed records matching the active filters as CSV. Run `node scripts/validate.mjs` to check the catalogue before publishing.

## Theses and dissertations

Use `content/theses.json` to add a work to `teses.html`. Verify the exact defense date and each credited INEO role in the official repository or defense record. Use `defenseDate` in ISO format starting with `2025-05-01` (inclusive), `level` as `masters` or `doctorate`, and include `title`, `author`, `institution`, `program` when confirmed, and the official `url`. Store each work once and list all documented links in `links` using the exact directory `name` and the corresponding `role` (`author`, `advisor` or `coadvisor`). An optional `displayName` may reproduce a confirmed name variant from the official source. Preserve newest-first order and run `node scripts/validate.mjs`. The CSV uses the full filtered result set.
