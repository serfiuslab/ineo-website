/* Event photos supplied by Filipe are identified by year. The 2002 IMMP and
 * 2010 INEO photographs are original JPEGs extracted from supplied PDFs.
 * The 2023 workshop album and remaining undated archival photos came from
 * the legacy INEO site. Do not infer people or unverified event locations.
 * Each entry keeps its own source, section and bilingual caption for editing.
 */

const galleryPhotos = [
  { src: 'assets/gallery/encontro-ineo-2026-01.webp', group: 'recent', pt: 'Encontro INEO 2026', en: 'INEO Meeting 2026' },
  { src: 'assets/gallery/encontro-ineo-2026-02.webp', group: 'recent', pt: 'Encontro INEO 2026', en: 'INEO Meeting 2026' },
  { src: 'assets/gallery/encontro-ineo-2026-03.webp', group: 'recent', pt: 'Encontro INEO 2026', en: 'INEO Meeting 2026' },
  { src: 'assets/gallery/encontro-ineo-2024-grupo.webp', group: 'annual2024', pt: 'Encontro Anual do INEO 2024: fotografia coletiva', en: 'INEO Annual Meeting 2024: group photograph' },
  { src: 'assets/gallery/encontro-ineo-2023-grupo.webp', group: 'workshop', pt: 'Encontro Anual do INEO 2023: fotografia coletiva', en: 'INEO Annual Meeting 2023: group photograph' },
  { src: 'assets/gallery/ineo-workshop-2023.jpg', group: 'workshop', pt: 'Workshop INEO 2023', en: 'INEO Workshop 2023' },
  { src: 'assets/gallery/workshop-ineo-2023-01.webp', group: 'workshop', pt: 'Boas-vindas ao Workshop INEO 2023', en: 'Welcome to INEO Workshop 2023' },
  { src: 'assets/gallery/workshop-ineo-2023-02.webp', group: 'workshop', pt: 'Apresentação científica no Workshop INEO 2023', en: 'Scientific presentation at INEO Workshop 2023' },
  { src: 'assets/gallery/workshop-ineo-2023-03.webp', group: 'workshop', pt: 'Público durante uma sessão do Workshop INEO 2023, registro 1', en: 'Audience during an INEO Workshop 2023 session, view 1' },
  { src: 'assets/gallery/workshop-ineo-2023-04.webp', group: 'workshop', pt: 'Público durante uma sessão do Workshop INEO 2023, registro 2', en: 'Audience during an INEO Workshop 2023 session, view 2' },
  { src: 'assets/gallery/workshop-ineo-2023-05.webp', group: 'workshop', pt: 'Público durante uma sessão do Workshop INEO 2023, registro 3', en: 'Audience during an INEO Workshop 2023 session, view 3' },
  { src: 'assets/gallery/workshop-ineo-2023-06.webp', group: 'workshop', pt: 'Público durante uma sessão do Workshop INEO 2023, registro 4', en: 'Audience during an INEO Workshop 2023 session, view 4' },
  { src: 'assets/gallery/workshop-ineo-2010.jpg', group: 'archive', pt: 'Workshop INEO 2010, Nazaré Paulista (SP), 29 a 31 de março', en: 'INEO Workshop 2010, Nazaré Paulista (SP), March 29–31' },
  { src: 'assets/gallery/encontro-immp-2002.jpg', group: 'archive', pt: 'Encontro do IMMP, 2002: origens da rede', en: 'IMMP Meeting, 2002: origins of the network' },
  { src: 'assets/gallery/research-network-group.jpg', group: 'archive', pt: 'Pesquisadores e integrantes da rede', en: 'Researchers and network participants' },
  { src: 'assets/gallery/scientific-presentation.jpg', group: 'archive', pt: 'Apresentação em encontro científico', en: 'Presentation at a scientific meeting' },
  { src: 'assets/gallery/laboratory-equipment.jpg', group: 'archive', pt: 'Infraestrutura de laboratório', en: 'Laboratory infrastructure' },
  { src: 'assets/gallery/flexible-electronics.jpg', group: 'archive', pt: 'Dispositivo eletrônico flexível', en: 'Flexible electronic device' }
];

const gallerySourceKeys = { recent: 'sourceRecent', annual2024: 'source2024', workshop: 'sourceWorkshop', archive: 'sourceArchive' };

const galleryCopy = {
  pt: {
    title: 'Encontros e atividades da rede',
    sourceRecent: 'ENCONTRO INEO 2026',
    source2024: 'ENCONTRO INEO 2024',
    sourceWorkshop: 'WORKSHOP INEO 2023',
    sourceArchive: 'ACERVO HISTÓRICO',
    count: (index, total) => `Foto ${index} de ${total}`
  },
  en: {
    title: 'Network meetings and activities',
    sourceRecent: 'INEO MEETING 2026',
    source2024: 'INEO MEETING 2024',
    sourceWorkshop: 'INEO WORKSHOP 2023',
    sourceArchive: 'HISTORICAL ARCHIVE',
    count: (index, total) => `Photo ${index} of ${total}`
  }
};

let galleryIndex = 0;
let galleryLanguage = document.documentElement.lang === 'en' ? 'en' : 'pt';
let lastPhotoTrigger = null;
const galleryGrids = {
  recent: document.getElementById('gallery-recent-grid'),
  annual2024: document.getElementById('gallery-2024-grid'),
  workshop: document.getElementById('gallery-workshop-grid'),
  archive: document.getElementById('gallery-grid')
};
const photoDialog = document.getElementById('photo-dialog');

function photoSource(index, copy) {
  return copy[gallerySourceKeys[galleryPhotos[index].group]];
}

function updateLightbox() {
  const copy = galleryCopy[galleryLanguage];
  const current = galleryIndex + 1;
  const photo = galleryPhotos[galleryIndex];
  document.getElementById('lightbox-image').src = photo.src;
  document.getElementById('lightbox-image').alt = `${photo[galleryLanguage]}, ${copy.count(current, galleryPhotos.length)}`;
  document.getElementById('lightbox-counter').textContent = copy.count(current, galleryPhotos.length);
  document.getElementById('lightbox-caption').textContent = photo[galleryLanguage];
}

function openPhoto(index, trigger) {
  galleryIndex = index;
  lastPhotoTrigger = trigger;
  updateLightbox();
  photoDialog.showModal();
}

function shiftPhoto(offset) {
  galleryIndex = (galleryIndex + offset + galleryPhotos.length) % galleryPhotos.length;
  updateLightbox();
}

function renderGallery(lang) {
  galleryLanguage = lang;
  const copy = galleryCopy[lang];
  Object.values(galleryGrids).forEach(grid => grid.replaceChildren());
  galleryPhotos.forEach((photo, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'photo-tile';
    button.setAttribute('aria-label', `${translations[lang].galleryOpen}: ${photo[lang]}, ${copy.count(index + 1, galleryPhotos.length)}`);
    const image = document.createElement('img');
    image.src = photo.src;
    image.loading = index < 2 ? 'eager' : 'lazy';
    image.alt = `${photo[lang]}, ${copy.count(index + 1, galleryPhotos.length)}`;
    const content = document.createElement('span'); content.className = 'photo-tile-copy';
    const source = document.createElement('small'); source.textContent = photoSource(index, copy);
    const title = document.createElement('strong'); title.textContent = photo[lang];
    content.append(source, title);
    button.append(image, content);
    button.addEventListener('click', () => openPhoto(index, button));
    galleryGrids[photo.group].append(button);
  });
  if (photoDialog.open) updateLightbox();
}

document.getElementById('lightbox-close').addEventListener('click', () => photoDialog.close());
document.getElementById('lightbox-prev').addEventListener('click', () => shiftPhoto(-1));
document.getElementById('lightbox-next').addEventListener('click', () => shiftPhoto(1));
photoDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    shiftPhoto(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
photoDialog.addEventListener('click', event => { if (event.target === photoDialog) photoDialog.close(); });
photoDialog.addEventListener('close', () => lastPhotoTrigger?.focus());

window.addEventListener('ineo:language', event => renderGallery(event.detail.lang));
renderGallery(galleryLanguage);
