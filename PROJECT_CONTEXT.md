# INEO Website: Project Context and Design Decisions

> This is the canonical handoff for future Codex sessions. Read it before making architectural, scientific, content, or visual decisions. The user and Serena developed this brief through a longer design conversation that is not necessarily available in a new coding task.

## Project identity

- **Institution:** INEO, *Instituto Nacional de Eletrônica Orgânica e Sustentável* (National Institute of Organic and Sustainable Electronics).
- **Repository:** `serfiuslab/ineo-website`, owned by the user's GitHub account. The account name is only a repository owner identifier; do not associate the old SERFIUS research group identity with the INEO website.
- **Initial developer/editor:** Prof. Dr. Filipe Camargo Dalmatti Alves Lima, collaborating with Serena (ChatGPT/Codex). Additional INEO staff may maintain the site later.
- **Official visual asset:** `assets/ineo-logo.png`, supplied by Filipe. It has blue electronic-circuit lettering, a green molecular ring and a white background. Do not redraw or change the official mark without explicit permission.
- **Existing institutional source:** <https://sites.google.com/unesp.br/ineo2020/in%C3%ADcio>. Treat it as a *historical source*, not automatically current governance or membership data.

## Decisions already made with Filipe

1. **White background is non-negotiable.** The whole visual direction is light, spacious and predominantly white, coordinating with the official logo. Use dark/electric blue, green and subtle cool grays as restrained accents. Do not propose a dark-theme redesign unless Filipe changes this requirement.
2. **A scientific portal, not a conventional brochure.** The visitor should encounter meaningful scientific interactivity on the home page. The starting idea is an elegant molecular/charge/device explainer, suitable for both specialists and curious students.
3. **UI/UX is the primary design priority.** Filipe is comfortable retaining the existing institutional information architecture. Modernize the navigation, discovery, accessibility, mobile experience and publication workflows without imposing a large structural reorganization.
4. **Bilingual Portuguese and English.** Use one codebase and an explicit PT/EN language toggle. Translate meaningful UI text, figure labels, accessible names and explanatory content. Proper names and DOIs remain unchanged.
5. **Scientific credibility matters.** Explanations should be accurate and approachable, not infantilized. Mark schematic illustrations as conceptual, distinguish models from measurements, provide context, assumptions and limitations, and explain that an organic material is not automatically environmentally sustainable.
6. **GitHub Pages is the intended hosting platform.** Keep the project deployable as static assets, through GitHub Actions where appropriate. Do not move it to another hosting provider without asking.
7. **Initially lightweight and maintainable.** Filipe is the only developer for now, but an INEO editorial team will maintain content later. Prefer understandable source files, validated data, simple editorial procedures and documented decisions over unnecessary framework complexity.

## Institutional information architecture

The previous website includes Home, History, Research Areas, Management Committee, Participating Researchers, regional Hubs, Workshops, Publications and Short Courses, with additional News, innovation initiatives and an English version.

The historical research headings are:

- Electronic devices: organic structures and nanostructured systems, OLED, OPV and OFET devices, electronic/optical properties and device performance.
- Biosensors: thin films, interfaces, physicochemical properties, sensing in real environments and data analysis.
- Molecular and device modelling: molecular interactions, electronic structure, morphology, and electronic/ionic transport.

The **seven historical hubs** are Campinas; North/Northeast/Central-West; Paraná; Rio-Minas; São Carlos; Santa Catarina; and São Paulo. Membership and leadership under the renewed INEO must be verified before publication as current facts.

## The approved renewal proposal (source provided by Filipe, November 2026)

Filipe supplied the 27-page proposal submitted under the 2024 INCT call and confirmed that the renewed INEO project was selected. The proposal is a research and institutional **plan**, not a report of achieved results. The original submission is not included in this public repository because it contains personal identifiers, individual commitments and detailed financial information.

The renewed proposal defines **four strategic application areas**, which supersede the old three-area navigation in the public research cards:

1. Renewable energy: organic photovoltaics, energy conversion and storage, lightweight/flexible batteries and supercapacitors.
2. Health: portable biosensors, wearables and biomedical diagnostics/monitoring.
3. Agriculture: environmental sensors, precision agriculture and responsible use of natural resources.
4. Sustainable electronics: printed/flexible devices, renewable materials, greener synthesis, biodegradability, reuse and recyclability studied across the device life cycle.

These four areas are supported by **cross-cutting methods**, not replaced by them: synthesis/characterization, electronic-structure and molecular/device modelling, experimental device engineering, data science/AI, and training. The proposal additionally includes neuromorphic electronics, international collaboration, scientific outreach and knowledge transfer. Do not imply that all subtopics are already operational or that all prototypes have been demonstrated.

The proposal places the headquarters at **IFSC/USP** and retains the **seven regional hubs** enumerated above. It describes a steering committee and a multi-institutional network; **do not publish a current committee roster or definitive membership counts without editorial validation**. Historical continuity refers to the previous INEO coordinated by Roberto Faria from 2009 to 2024. A named proponent appears in the source, but submitting the proposal is not by itself confirmation of the published leadership roster.

The proposal cites approximately 1,500 publications and some trained researchers as **prior output from participating groups**. These are neither publications generated by the renewed project nor individually verified INEO-funded records. Do not put them in the public site's live scholarly catalogue or a performance counter without validated provenance. Likewise, proposed targets, institutional partnerships and award dates should not be presented as completed outcomes.

The submitted proposal (held privately, CNPq process 408449/2024-1) records submission on **December 7, 2024** and a **planned project start of May 1, 2025**, duration 60 months. A confirmed contract-effective date was not established from the source. Filipe explicitly decided November 27, 2026 that the new INEO site's publication catalogue must use the proposal's **May 1, 2025** project start as its cutoff, rather than display the lifetime output of the queried researchers or reach back to the IMMP. This distinguishes the renewed INEO's period from its historical predecessor; the old site remains an archive.

Sustainability is a research objective requiring evidence across production, use and end-of-life, not a guaranteed property of organic matter. The text emphasizes green synthesis, solvent reuse, biodegradability, circularity and avoiding harmful compounds. The proposal relates especially to UN SDGs 7 (energy), 9 (innovation/infrastructure) and 12 (responsible production/consumption).

The public site was updated to reflect this four-area structure with cautious wording. The original PDF remains outside the repository and must not be uploaded or copied into public assets without explicit authorization.

Do not invent or silently carry over contact addresses, funding award numbers, leadership, updated researcher lists, bibliometric counts, funding acknowledgements, current news or conference dates.

## Intended visitor journeys

- **Curious learner:** open the white scientific homepage, manipulate or step through a schematic molecular explanation, explore OLEDs/OPVs/OFETs/biosensors, then learn how researchers investigate them.
- **Researcher or collaborator:** quickly navigate to research areas, hubs, investigators, publications and institutional contacts.
- **Student:** discover introductory scientific content, short courses, workshops and opportunities for further reading.
- **Editorial team:** add validated publication records and update text without needing extensive front-end development skills.

## Science interaction direction

The current home-page prototype has three stages: **structure, charge and device**. It combines native SVG and CSS animation, accessible tabs, a pause control and `prefers-reduced-motion`. It is a *conceptual* figure, not a claim about actual transport trajectories or measured device structures.

Later chapters may expand to conjugation and electronic levels; morphology and charge transport; OLED, organic photovoltaic and OFET operation; biosensors; and sustainability across the material life cycle. Keep teaching interactive, concise and scientifically qualified. KonoLab's educational design patterns are a useful inspiration, but the INEO site must have its own independent institutional identity.

## Publication aggregation: OpenAlex automation (November 27, 2026)

The site now supports a living searchable catalogue for scientific works authored by researchers Filipe selected to query. OpenAlex and ORCID supply **candidate metadata**, but an article authored by a selected researcher is not automatically an INEO-funded publication. Do not use automatically collected publication counts as institutional impact metrics without a defined attribution policy.

Filipe supplied an initial cohort of 16 names, institutional abbreviations and ORCIDs, preserved in `content/researchers.json`. These are **initial search subjects, not a definitive roster of current institutional membership**. `scripts/sync-openalex.mjs` queries each ORCID directly, looks up the OpenAlex author profile for traceability, and retrieves **only articles and reviews dated on or after May 1, 2025**, using OpenAlex's `from_publication_date` filter plus a local cutoff check. It deduplicates overlapping publications by DOI/OpenAlex ID, and generates `dist/content/openalex.json` during the GitHub Pages build. The browser independently applies the same cutoff to prevent stale data showing older items. No visitor's browser calls the live API, no API credential is published, and no generated catalogue data is committed to source automatically. The workflow runs on push, manual dispatch, and a daily GitHub Actions schedule. A free key may be configured under the `OPENALEX_API_KEY` Actions secret to support continuous use.

The UI explicitly labels those records as *automated OpenAlex metadata / publications of the selected researchers*, groups them by year (descending), supports text/year/researcher filtering, and incrementally loads more results. This directly implements Filipe's requested discovery view without falsely labeling all records as INEO outputs. An editor can later verify individual works and attribution in the separate curated register.

The prototype's `content/publications.json` remains intentionally empty. Only entries with `verified: true`, a title and a valid year from this **separately curated register** are presented as verified. The automated feed has `verified:false` and is displayed with a prominent explanatory label instead. A verified record supersedes a duplicate OpenAlex candidate. Tests and maintenance instructions are in `README.md`.

### Historical publication visualization (November 28, 2026)

Filipe requested a dynamic, bilingual historical year-by-year chart starting in **2000**, including a cumulative view, interactive year selection, progression replay and documented network milestones. This chart must **not** change the May 1, 2025 cutoff for the detailed renewed-project catalogue. The GitHub Actions OpenAlex sync now queries the same 16 selected ORCID profiles back to January 1, 2000, deduplicates by DOI/OpenAlex ID, generates a `historicalTrend` annual/cumulative aggregate in `dist/content/openalex.json`, and separately retains only eligible post-May-2025 records in the detailed `publications` array. No fake annual counts should be shipped when the API is unavailable. The chart is historical **cohort bibliography**, not verified INEO/IMMP publication output. Markers show IMMP selection (2001; activity began 2002), transition to INEO (2010), the 2014 INEO funding call, and planned renewed-project start (May 2025). Avoid unverified labels such as “INEO 3.”

The final section of `historia.html`, **INEO em Movimento / INEO in Motion**, is a specifically historic archive, not a current news/event feed. It provides source-linked cards for old news and the 2024 CT&I conference, workshops and the 2023 gallery, short courses, archived innovation examples (Blade Innovation/Autocoat, Blatron), plus the original institutional YouTube video. Maintain the historical status disclaimer and verify updated links before future changes.

## Existing implementation

- `index.html`: one-page institutional portal with interactive scientific hero, institute, research, discovery, network hubs, publications, activities, and footer.
- The research section now presents the renewed project's four strategic application areas; synthesis, characterization, modelling and AI are identified as cross-cutting methods.
- `styles.css`: responsive light visual system with a predominantly white background and accessible focus states.
- `app.js`: PT/EN dictionary, scientific-stage controls, reduced-motion interaction, historic hub selector and publication catalogue rendering.
- `assets/ineo-logo.png`: official supplied logo; retain original bytes.
- `content/publications.json`: verified-publication data source, intentionally empty. `content/researchers.json` holds the initial search cohort; `content/openalex.json` is a local placeholder replaced during GitHub Pages deployment.
- `scripts/sync-openalex.mjs`: build-time automated OpenAlex harvest. `scripts/test-openalex.mjs`: deterministic mocked API tests, including pagination, DOI deduplication, and rate-limit retry.
- `scripts/validate.mjs`: checks bilingual key parity, local anchors, JSON schema, logo presence, and reduced-motion support.
- `.github/workflows/pages.yml`: static deploy workflow for GitHub Pages when Pages is enabled.
- `README.md`: setup, publication schema, deployment and limitations.

Run `node --check app.js && node scripts/validate.mjs` before committing content or UI changes.

## Historical pages and photography (November 2026)

Filipe requested that the original content from the previous INEO website's **História do INEO** page be preserved in the renewed portal, along with a top-nav **História** page, a **Galeria** page, and an **Encontro INEO Anual** link. The nav's former "Explore the science" CTA was replaced by a highlighted event link; the science exploration remains accessible from the homepage hero. The official logo file remains unchanged, with CSS crop/scale adjusted to prevent clipping of its subtitle.

- `historia.html` + `history.js`: separate long-form bilingual history page. Includes the user-provided account of organic electronics (conducting polymers, organic photovoltaics, OLEDs, organic transistors and bioelectronics), the development of the Brazilian organic-electronics community, the IMMP and the INEO, and the original 11 cited references. The article is interleaved with a conceptual doping demonstration, an interactive scientific timeline and one photograph from the historical site. These illustrations are educational, not measurements. Historical references are transcribed and require bibliographic checking before scholarly reuse.
- `galeria.html` + `gallery.js`: five publicly displayed images preserved as local web-resolution captures from the legacy INEO Google Site homepage carousel, bundled under `assets/gallery/`. The old images' remote URLs did not render reliably on GitHub Pages, so all gallery images and the history image now reference local files. The interactive keyboard-accessible viewer includes careful bilingual captions. **These are screen captures from a public site, not approved camera originals.** Replace with original photos if supplied. Do not infer personal names, dates or locations beyond visible source evidence.
- `encontro.html`: dedicated event landing page linking to **Filipe's Even3 URL for the 2026 Workshop proceedings** (`https://www.even3.com.br/anais/workshop-do-ineo-2026/`). The page identifies this as *anais/proceedings*, not registration; leave future registration pending a separately verified link.
- `subpages.css`: page-specific editorial and gallery styles; shared header and light design remain in `styles.css`.

The historical source contains period-specific counts (over 40 groups, over 90 researchers, around 40 postdocs, 150 graduate students, etc.) and references to activities through 2023. They appear in an explicitly labeled *historical record*, not a current INEO dashboard. When updating this page, retain that distinction. This also applies to the old group's name (*Instituto Nacional de Eletrônica Orgânica*) versus the renewed (*... e Sustentável*).

The GitHub Actions static packaging must include all root `.html`, `.js` and `.css` files, not just the original homepage files. Validate all four pages and bilingual data before publishing.

### Expanded photo collection (December 1, 2026)

Filipe supplied original group photographs labeled 2023 and 2024, plus PDF scans identifying earlier gatherings in 2002 and 2010, and explicitly approved adding them to the public gallery. He confirmed that the **2002** photograph documents an **IMMP meeting**, the predecessor of the INEO, and that the **2023** and **2024** group photographs were from INEO annual meetings. The **2010** photograph is labeled within the supplied PDF as **Workshop Ineo 2010, Nazaré Paulista - SP, March 29–31, 2010**. Do not retroactively call the 2002 event an INEO meeting or infer unverified participants and locations.

The four distinct images were locally bundled as `assets/gallery/encontro-immp-2002.jpg`, `workshop-ineo-2010.jpg`, `encontro-ineo-2023-grupo.webp`, and `encontro-ineo-2024-grupo.webp`. The 2002 and 2010 JPEGs were extracted directly from their supplied PDFs without a screenshot or re-encoding. Another supplied 2026 photograph repeated the composition already present as `encontro-ineo-2026-03.webp`; no duplicate was added. The gallery now contains **18 distinct entries**, organized under 2026, 2024, 2023 and historical archive. The bilingual `gallery.js` entries now keep source, group and translations together, rather than parallel index-based arrays, so a future editor can insert photos more reliably. The historical page itself was not modified as part of this gallery-only update; potential integration of 2002/2010 photographs into the history timeline remains a separate design conversation.

During the December 1 publication attempt, GitHub Actions exhausted anonymous OpenAlex quota with a `429` response after its first researcher because `OPENALEX_API_KEY` was unset. The static deploy workflow was therefore extended with a conservative fallback: if OpenAlex refresh fails, fetch and schema-check the last successfully published `content/openalex.json` from the public GitHub Pages URL. Preserve its `generatedAt` timestamp and all existing data without inventing or clearing records; allow gallery-only changes to deploy with an explicit Actions warning. If the previous data cannot be retrieved or does not match the current 101-ORCID schema and cutoff dates, stop deployment instead of using the empty source fixture. Adding the free `OPENALEX_API_KEY` Actions secret remains the correct long-term solution to restore reliable daily updates.

### Full-year photographic galleries (December 1, 2026)

Filipe now has three much larger ZIP archives of meeting photographs, from **2023, 2024 and 2026**, and wants them organized into **separate year-specific pages** instead of crowding the main gallery. Work is sequential: ingest 2023 now, and await the 2024 and 2026 ZIPs before preparing those later years. Full album images do **not** require editorial captions; generic accessible image numbers and a lightbox counter remain.

The first upload, `INEO_2023_Web.zip`, contains **302 valid, distinct JPEG images**, 301 at 1600×1067 and one labeled INEO 2023 cover at 1600×739. Web copies were prepared without metadata, resized to a maximum width of 1200 pixels at WebP quality 83, reducing the total album from about 56 MB to **22 MB**. To make large public uploads and incremental mobile viewing more practical, the copies were concatenated into **19 small binary packs** under `assets/gallery/album-packs/2023/` instead of 302 separately published assets. The deterministic `content/gallery-albums/2023.json` manifest describes every photograph's original filename, pack number, offset and byte length; it was generated using `node scripts/build-gallery-album.mjs 2023 <temporary-webp-source>`. The `galeria-2023.html` reuses the institutional header/footer and bilingual styling; shared `album.js` fetches only the needed packs, reconstructs photographs as browser Blob URLs, shows **30 thumbnail tiles at a time**, and supports keyboard-accessible lightbox navigation and individual photo downloading. Original JPEGs remain in the private user-supplied ZIP, never in the public repository. More years can use the same JS with a new HTML page and manifest.

To prevent main-gallery clutter, `galeria.html` now previews only **two** 2023 photos and links clearly to the complete album, rather than rendering all eight previously featured 2023 images. The six displaced legacy workshop pictures are still kept locally; no original historical photo was deleted. The main overview has **12** displayed entries across 2026, 2024, 2023 and the historical archive. Its research, institution and public-galleries navigation remain unchanged. The 2024 and 2026 album pages must not be invented before Filipe supplies those ZIPs.

## Current limitations / next tasks

This is an **initial prototype**, not a verified public institutional launch. The public GitHub Pages URL was successfully deployed on November 27, 2026. Continue visual/mobile QA after changes; improve interactive scientific depth; confirm the renewed INEO's governing roster, network counts, institutional contacts and final award details; curate network and paper data; and obtain Filipe's design approval before treating the result as final.

## Virtual Laboratory for science outreach (November 28, 2026)

Filipe approved creating **real interactive investigations** in the Research area, useful not only to visitors but also to secondary-school students and teachers during future educational activities. Build scientifically grounded, bilingual, keyboard-friendly experiences with white backgrounds and INEO blue/green colors. The initial release uses a separate `laboratorio.html` page, linked from the homepage Research section and footers, without crowding the top navigation or changing OpenAlex.

Three first experiments are implemented: (1) an OLED with voltage and illustrative emission-color controls, (2) an organic photovoltaic cell with separate illumination and charge-collection controls, and (3) a biosensor with target concentration and matching/nonmatching receptor controls plus a saturating illustrative response curve. Every experiment has a student hypothesis prompt, collapsible explanation and reset. The controls work offline, are bilingual, and honor reduced motion. The input/output models are **qualitative, uncalibrated demonstrations**, not real material properties, experimental results, diagnostic readings or efficiency estimates; that disclaimer must remain visible. Possible future chapters include molecular conjugation, experimental absorption/emission spectra from approved datasets, and lifecycle assessment. Do not silently manufacture scientific data.

On November 28, Filipe noticed that changing the emission color alone did not change the OLED's voltage-response behavior. The first experiment was accordingly refined: choose emitting material (blue/green/red), contact energy alignment (favorable/intermediate/difficult), and applied voltage independently. The model now varies **illustrative emission onset and brightness**, shows wavelength and photon energy, visualizes three comparative emission-versus-voltage curves, and distinguishes possible electrical injection from visible emission. Neither optical wavelength nor its emitter energy gap is the electrode work function; work functions matter via energy-level alignment and charge-injection barriers. The model does not equate photon energy with threshold voltage, and its thresholds are deliberately not real OLED data. Previously the organic active stripe remained colored even at zero bias; the new visualization returns to a neutral layer with no visible carriers or photons at zero volts. The test suite checks all these model behaviors.

### Guided investigations and mobile experience (November 28, 2026)

Filipe approved moving from merely interactive demonstrations to **student-led scientific investigations**, while prioritizing mobile usability. Every existing OLED, OPV and biosensor experiment now has an in-page **investigation notebook**: students enter a hypothesis, explicitly capture settings and simulated responses in scenario A and scenario B, read the numerical difference, get a warning if they varied more than one control, write a conclusion and download a bilingual plain-text report. Notes exist only in the open page and are not transmitted or persisted; learners must download the report before closing or refreshing. The report and panels explicitly identify illustrative model outputs, not experimental data. Do not confuse this feature with a real laboratory notebook or measured research dataset.

At phone widths, the workbench puts larger touch-friendly controls before the device diagram, with an inline sticky live-response badge so visitors see feedback without scrolling back and forth. Smaller graphics and a one-column investigation layout preserve space; the official white/blue/green design stays intact. The scientific model equations and the 16-person OpenAlex cohort remain unchanged; Filipe is waiting to verify all researchers and hubs before revisiting aggregation.

### Orbital-conjugation interactive investigation (November 28, 2026)

Filipe requested a **fourth** Virtual Laboratory experiment illustrating sp²/sp³ hybridization, projected orbital shapes, cis/trans geometry, conjugation and torsion. The new `conjugacao` chapter presents an animated SVG polyene-style carbon backbone with alternating bonds, oppositely phased lobes of the unhybridized p orbital at sp² sites, animated π-overlap guides, a saturated sp³ site's approximately tetrahedral σ hybrid-lobe projection, and a separate explanatory cis/trans double-bond substituent inset. Users can alter the number of carbons, cis/trans layout, saturated sp³ interruption and relative torsion between fragments; the model has its own mobile readout, A/B investigation notebook and qualitative π/π* spacing illustration. Reset and bilingual copy follow the existing rules.

Critically, **cis and trans are not modeled as an intrinsic electronic-gap ranking**: both may be conjugated, and switching only cis/trans leaves the illustrative score unchanged. The `conjugationModel()` teaching heuristic counts contiguous p-bearing sp² sites; one interior sp³ carbon splits a simple π pathway, and torsion attenuates a central interfragment connection while leaving internal fragment conjugation. This is expressly **not a quantum calculation, conductivity prediction, HOMO-LUMO gap measurement or experimental spectrum**. The projected orbital shapes do not depict a physical orbital morphing under voltage: each control compares different hypothetical chemical structures, and cis/trans switches do not simulate isomerization chemistry. The source animation honors reduced motion and includes an IUPAC scholarly reading link. No OpenAlex files or researcher roster changes were authorized for this work.

The footer now cites `ineo.social@gmail.com` and the INEO YouTube channel at `https://www.youtube.com/channel/UCWodZrO5kmt6QFDrZiXugHg`, verified against the old institute site and the 2026 Workshop proceedings. Do not publish unsupported social-media profiles. The proposed 2026 workshop photograph from the UFOP laboratory page was **not** copied into the repository; original media/permissions remain to be confirmed.

### Expanded interactive history timeline (November 28, 2026)

Filipe asked for richer scientific details, more interactive animation, and sourced discoveries after 2000 in the **Explore marcos da eletrônica orgânica** section. The new `historia.html` / `history.js` timeline presents 13 sourced worldwide scientific milestones (1977–2021): conducting polymers; two-layer OPV; small-molecule OLED; field effects; polymer LED; polymer–fullerene heterojunctions; the 2000 Nobel; inkjet-printed polymer transistor circuits; extreme folding; ultrathin electronic foils; the 2016 consolidation review on plastic bioelectronics; Y6 non-fullerene acceptors in 2019; and >18% laboratory organic photovoltaic cells in 2021. Each entry has matched PT/EN discovery, physical mechanism, significance, a source link, and an animated schematic selected from seven simple physical illustrations. The chronological selector scrolls horizontally on mobile, supports keyboard arrows/Home/End and optional 5.2-second sequential playback, and respects reduced motion. The 2016 source is clearly marked as a review; reported vs certified organic PV efficiencies are distinguished. These are **global scientific landmarks**, not claims that INEO produced the cited research. The user-supplied legacy text and its 11 references are preserved unchanged. OpenAlex sync, counts and group membership are outside scope.

## Complete network ORCID update (November 28, 2026)

Filipe supplied 103 name/ORCID records matching all 103 people in the published network roster, grouped by the same eight hubs. Of these, **101 valid, unique ORCIDs** were cross-checked against `content/network.json` by name, hub and institution and added to `content/researchers.json`. **Helder Nunes da Cunha** and **João Mariz Guimarães Neto** have no located ORCID and are retained in a separate `pendingOrcids` list, excluded from automated searches until reliably identified. They must not be assigned conjectured identifiers. The GitHub Pages OpenAlex sync now generates `coverage` metadata and collects articles and reviews for the enlarged cohort, preserving the **May 1, 2025** detailed-catalogue cutoff and the separate **January 1, 2000** historical chart start. Both counts represent a researcher-cohort bibliography, not verified INEO-funded output; records remain uncurated until human review. The publications-page disclaimer explicitly reflects the 101/103 coverage. Update both PT/EN copy, the schema tests and browser cache-busting script URLs if the cohort changes again. The roster and pole directory itself were not altered in this step.


## How to collaborate in future conversations

When a new Codex task starts, read `AGENTS.md`, `PROJECT_CONTEXT.md` and `README.md`, inspect the current files, and continue from the repository state. Do not require Filipe to re-explain the white-background rule, bilingual requirement, official logo or scientific-portal concept. For new major decisions, ask one focused question at a time and keep the dialogue in Brazilian Portuguese unless requested otherwise.

### 2024 annual meeting album (December 1, 2026)

Filipe supplied `INEO_2024_Web.zip` with 68 photographs and approved reusing the 2023 album design. The 2024 album uses the same metadata-stripped WebP optimization, shared bilingual viewer, incremental display of 30 photos, lightbox and downloads, with eight packs totaling 8,927,826 bytes. Keep the 12 main-gallery previews unchanged, and link the 2024 album below its existing group photo. The original ZIP stays outside the public repository. The 2026 album uses 399 of the 400 photographs supplied in `INEO_2026_Web.zip`. The existing three overview photos are retained and linked to the album. `IMG_5298.jpg` is excluded from the album because it is the same photograph as the overview group image `encontro-ineo-2026-03.webp`. Distinct frames from group-photo sequences are retained.

### Scientific Observatory publication (December 4, 2026)

Filipe approved publishing the standalone scientific observatory linked from the Publications page. It uses a dated OpenAlex snapshot refreshed separately from the daily catalogue. The public Observatory now includes the Collaboration Network under its own section, distinguishes the calendar-year and detailed publication counts, and exports OpenAlex abstracts and keywords when available. The expertise explorer remains in the beta.

### INEO Global (public website)

The standalone international coauthorship map and its link under the Observatory in Publications were approved for the official site. The map and Observatory preserve supported filters when linking to each other. The daily Pages workflow refreshes the map only after a successful OpenAlex catalogue refresh and retains validated data when a refresh fails.

## Public Network News (December 2026)

Filipe approved publishing the reviewed researcher activity catalogue on `noticias.html`, accessible from both main menus. Coverage starts May 1, 2025 and includes awards, outreach, events and press coverage. The page filters by researcher, hub, year, date range and activity type, and exports the filtered reviewed records as CSV. The public catalogue also includes institutional newsletter issues that mention INEO researchers. The beta collector and its review queue operate locally.

### Theses and dissertations

Publications includes a bilingual theses catalogue with a source-verified selection. It uses the defense date from May 1, 2025 inclusive and the existing network roster to document authorship, supervision or co-supervision. Repository deposit dates and committee membership do not establish eligibility. Keep one entry per work in the curated data, retain the official link and list all documented network roles. The browser and CSV use the same filtered records.

### Network map coverage

The selected hub highlights every institutional state represented by its roster, including out-of-state affiliations. The map legend and the hub summary use the same states. Numbered pins and their legend use the cities identified for each hub in the supplementary researcher directory. Coordinates represent city centers.

### Network coordination

The network overview presents the general coordinator. Each hub panel highlights the regional coordinators supplied by Filipe, including shared coordination in São Paulo and Rio-Minas.

On December 11, 2026, Filipe confirmed Roberto Mendonça Faria at IFSC-USP in São Carlos (SP). Keep USP as the parent institution and show IFSC-USP as his unit in the directory. Curitiba no longer belongs on the São Carlos hub map. The canonical roster name is Yvonne Primerano Mascarenhas.

On December 14, 2026, Filipe added Paulo Augusto Raymundo-Pereira (USP, SP, São Carlos hub). ORCID 0000-0003-0379-1592 resolves to OpenAlex A5044005471. The roster has 104 members, 102 registered ORCIDs and 18 São Carlos members.

The annual meeting navigation now prioritizes Workshop INEO 2027. Its page summarizes the Even3 dates, eligibility, rules, topics, preliminary program, guests, committee and venue, with official external operational links. Previous editions are grouped below with gallery and proceedings access. The Even3 text lists March 29 for registration closing, while the ticket metadata lists March 24; preserve the discrepancy until the organizer confirms the intended date. The PDF program was mentioned without an active download link. No API or Worker is used.
