/* Reusable, bilingual event-album viewer for static GitHub Pages.
 * Each year has a JSON index in content/gallery-albums/<year>.json.
 * Individual photos intentionally have no editorial captions.
 */

(() => {
  const year = document.body.dataset.albumYear;
  const grid = document.getElementById('album-grid');
  const count = document.getElementById('album-count');
  const status = document.getElementById('album-status');
  const more = document.getElementById('album-load-more');
  const dialog = document.getElementById('album-dialog');
  const image = document.getElementById('album-lightbox-image');
  const counter = document.getElementById('album-lightbox-counter');
  const download = document.getElementById('album-download');
  const close = document.getElementById('album-close');
  const previous = document.getElementById('album-prev');
  const next = document.getElementById('album-next');

  if (!/^\d{4}$/.test(year ?? '') || !grid || !dialog) return;

  const copy = {
    pt: {
      loading: 'Carregando fotografias…',
      error: 'Não foi possível abrir o álbum. Tente recarregar a página.',
      count: total => `${total} fotografias neste álbum`,
      photo: (index, total) => `Foto ${index} de ${total} do Encontro INEO ${year}`,
      position: (index, total) => `Foto ${index} de ${total}`,
      open: index => `Ampliar foto ${index}`
    },
    en: {
      loading: 'Loading photographs…',
      error: 'The album could not be loaded. Please refresh the page.',
      count: total => `${total} photographs in this album`,
      photo: (index, total) => `Photo ${index} of ${total} from INEO Meeting ${year}`,
      position: (index, total) => `Photo ${index} of ${total}`,
      open: index => `Enlarge photo ${index}`
    }
  };

  const batchSize = 30;
  let files = [];
  let packs = [];
  let visible = 0;
  let selected = 0;
  let lastTrigger = null;
  let state = 'loading';
  const packCache = new Map();
  const imageUrls = new Map();

  const language = () => document.documentElement.lang === 'en' ? 'en' : 'pt';

  async function packBytes(index) {
    if (!packCache.has(index)) {
      const pack = packs[index];
      const request = fetch(`assets/gallery/album-packs/${year}/${encodeURIComponent(pack.file)}`)
        .then(response => {
          if (!response.ok) throw new Error(`Album pack HTTP ${response.status}`);
          return response.arrayBuffer();
        })
        .then(bytes => {
          if (bytes.byteLength !== pack.bytes) throw new Error(`Incomplete album pack ${pack.file}`);
          return bytes;
        })
        .catch(error => { packCache.delete(index); throw error; });
      packCache.set(index, request);
    }
    return packCache.get(index);
  }

  async function photoUrl(index) {
    if (imageUrls.has(index)) return imageUrls.get(index);
    const photo = files[index];
    const bytes = await packBytes(photo.pack);
    const url = URL.createObjectURL(new Blob([
      bytes.slice(photo.offset, photo.offset + photo.bytes)
    ], { type: 'image/webp' }));
    imageUrls.set(index, url);
    return url;
  }

  async function showPhoto(index) {
    selected = (index + files.length) % files.length;
    const requested = selected;
    image.removeAttribute('src');
    image.alt = copy[language()].photo(selected + 1, files.length);
    counter.textContent = copy[language()].position(selected + 1, files.length);
    download.removeAttribute('href');
    try {
      const url = await photoUrl(requested);
      if (requested !== selected) return;
      image.src = url;
      download.href = url;
      download.download = files[requested].name;
    } catch (error) {
      console.error('INEO album photo could not be opened:', error);
    }
  }

  function updateLanguage() {
    const labels = copy[language()];
    if (state === 'loading') status.textContent = labels.loading;
    if (state === 'error') status.textContent = labels.error;
    if (files.length) count.textContent = labels.count(files.length);
    grid.querySelectorAll('[data-photo-index]').forEach(button => {
      const index = Number(button.dataset.photoIndex);
      button.setAttribute('aria-label', labels.open(index + 1));
      button.querySelector('img').alt = labels.photo(index + 1, files.length);
    });
    if (dialog.open) void showPhoto(selected);
  }

  async function renderMore() {
    more.disabled = true;
    const end = Math.min(visible + batchSize, files.length);
    try {
      const urls = await Promise.all(Array.from({ length: end - visible }, (_, offset) => photoUrl(visible + offset)));
      const fragment = document.createDocumentFragment();
      for (let index = visible; index < end; index += 1) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'photo-tile album-photo-tile';
        button.dataset.photoIndex = index;
        button.setAttribute('aria-label', copy[language()].open(index + 1));

        const thumbnail = document.createElement('img');
        thumbnail.src = urls[index - visible];
        thumbnail.alt = copy[language()].photo(index + 1, files.length);
        thumbnail.loading = 'lazy';
        thumbnail.decoding = 'async';
        button.append(thumbnail);
        button.addEventListener('click', () => {
          lastTrigger = button;
          void showPhoto(index);
          dialog.showModal();
        });
        fragment.append(button);
      }
      grid.append(fragment);
      visible = end;
      more.hidden = visible >= files.length;
      status.hidden = true;
    } catch (error) {
      status.textContent = copy[language()].error;
      status.hidden = false;
      console.error('INEO album photo pack could not be loaded:', error);
    } finally {
      more.disabled = false;
    }
  }

  async function loadAlbum() {
    state = 'loading';
    updateLanguage();
    try {
      const response = await fetch(`content/gallery-albums/${year}.json`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (data.schemaVersion !== 2 || data.year !== year || !Array.isArray(data.packs) || !data.packs.length ||
          !Array.isArray(data.photos) || !data.photos.length ||
          data.packs.some(pack => !/^[\w.-]+\.pack$/i.test(pack.file) || !Number.isSafeInteger(pack.bytes)) ||
          data.photos.some(photo => typeof photo.name !== 'string' || !/^[\w.-]+\.webp$/i.test(photo.name) || photo.name.includes('..') ||
            !Number.isSafeInteger(photo.pack) || !Number.isSafeInteger(photo.offset) || !Number.isSafeInteger(photo.bytes) ||
            photo.pack < 0 || photo.pack >= data.packs.length || photo.offset < 0 || photo.bytes < 10000 ||
            photo.offset + photo.bytes > data.packs[photo.pack].bytes)) {
        throw new Error('Invalid album manifest');
      }
      files = data.photos;
      packs = data.packs;
      count.textContent = copy[language()].count(files.length);
      state = 'ready';
      await renderMore();
    } catch (error) {
      state = 'error';
      status.hidden = false;
      updateLanguage();
      console.error(`INEO ${year} photo album failed to load:`, error);
    }
  }

  more.addEventListener('click', () => { void renderMore(); });
  close.addEventListener('click', () => dialog.close());
  previous.addEventListener('click', () => { void showPhoto(selected - 1); });
  next.addEventListener('click', () => { void showPhoto(selected + 1); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      void showPhoto(selected + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => lastTrigger?.focus());
  window.addEventListener('pagehide', () => imageUrls.forEach(url => URL.revokeObjectURL(url)));
  window.addEventListener('ineo:language', updateLanguage);
  loadAlbum();
})();
