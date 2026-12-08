// Mobile menu, sliding row, screenshot viewer and copy-email button. No dependencies.

const W = 'images/work/';

const galleries = {
  klikka: { name: 'Klikka', images: ['klikka-1'] },
  aurne: { name: 'AURNE', images: ['aurne-1', 'aurne-2', 'aurne-3'] },
  alnico: { name: 'Alnico Agency Partner Dashboard', images: ['alnico-1', 'alnico-2'] },
  kasir: { name: 'Kasir Super', images: ['kasir-1', 'kasir-2', 'kasir-3', 'kasir-4', 'kasir-5'] },
  carlyle: { name: 'Carlyle Financial', images: ['carlyle-1', 'carlyle-2'] },
  workflow: { name: 'Shopping expense tracker', images: ['workflow-1', 'workflow-2'] },
  choque: { name: 'Choque Carro', images: ['choque-1', 'choque-2'] },
  ayuda: { name: 'Ayuda con Lesiones', images: ['ayuda-1', 'ayuda-2', 'ayuda-3'] },
  corebridge: { name: 'Corebridge Solutions', images: ['corebridge-1', 'corebridge-2'] },
  msf: { name: 'Move to South Florida', images: ['msf-1'] },
  intervention: { name: 'Get an Intervention', images: ['intervention-1', 'intervention-2', 'intervention-3'] },
  kevin: { name: 'Kevin Sanjaya', images: ['kevin-1', 'kevin-2', 'kevin-3'] },
  putri: { name: 'Putri Berlian', images: ['putri-1', 'putri-2', 'putri-3'] },
  movie: { name: 'Movie List', images: ['movie-1', 'movie-2', 'movie-3', 'movie-4'] },
};

const viewer = document.getElementById('viewer');
const img = viewer.querySelector('.viewer__img');
const title = viewer.querySelector('.viewer__judul');
const count = viewer.querySelector('.viewer__hitung');
let current = null;
let index = 0;

function show(i) {
  const list = current.images;
  index = (i + list.length) % list.length;
  img.src = W + list[index] + '.webp';
  img.alt = `${current.name}, screenshot ${index + 1} of ${list.length}`;
  count.textContent = list.length > 1 ? `${index + 1} of ${list.length}` : '';
}

function open(key) {
  current = galleries[key];
  if (!current) return;
  title.textContent = current.name;
  viewer.toggleAttribute('data-single', current.images.length < 2);
  show(0);
  if (typeof viewer.showModal === 'function') {
    viewer.showModal();
  } else {
    window.open(img.src, '_blank', 'noopener');
  }
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-gallery]');
  if (trigger) open(trigger.dataset.gallery);
});

viewer.addEventListener('click', (e) => {
  const act = e.target.closest('[data-act]')?.dataset.act;
  if (act === 'close') viewer.close();
  else if (act === 'prev') show(index - 1);
  else if (act === 'next') show(index + 1);
  else if (e.target === viewer) viewer.close(); // click on the backdrop
});

viewer.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(index - 1);
  if (e.key === 'ArrowRight') show(index + 1);
});

viewer.addEventListener('close', () => {
  img.removeAttribute('src');
});

// Copy email
document.querySelectorAll('[data-copy]').forEach((btn) => {
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'Copied';
      btn.classList.add('is-done');
    } catch {
      btn.textContent = 'Copy failed';
    }
    setTimeout(() => {
      btn.textContent = label;
      btn.classList.remove('is-done');
    }, 2200);
  });
});

// Mobile menu
const toggle = document.querySelector('.nav__toggle');
const nav = document.getElementById('nav');
function setMenu(open) {
  if (open) nav.dataset.buka = '1';
  else delete nav.dataset.buka;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.addEventListener('click', () => setMenu(nav.dataset.buka !== '1'));
nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});

// Sliding row
document.querySelectorAll('[data-geser]').forEach((box) => {
  const track = box.querySelector('.geser__jalur');
  const [prev, next] = box.querySelectorAll('[data-arah]');
  const step = () => {
    const card = track.firstElementChild;
    return card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : track.clientWidth;
  };
  const update = () => {
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };
  box.querySelectorAll('[data-arah]').forEach((btn) => {
    btn.addEventListener('click', () => track.scrollBy({ left: step() * Number(btn.dataset.arah), behavior: 'smooth' }));
  });
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});
