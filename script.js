/* ============================================
   PRISCILA MACIEL | ARQUITETURA & DESIGN
   script.js
   ============================================ */

/* ---- GALERIA DE PROJETOS ---- */
function renderGallery(filtro) {
  const grid = document.querySelector('.gallery-grid');
  if (!grid) return;

  const isTodos = !filtro || filtro === 'Todos';
  const lista   = isTodos ? PROJETOS : PROJETOS.filter(p => p.categoria === filtro);

  if (!lista.length) {
    grid.innerHTML = '<p class="gallery-empty">Nenhum projeto nesta categoria ainda.</p>';
    return;
  }

  grid.innerHTML = lista.map((p, i) => {
    const isDestaque   = p.destaque && isTodos;
    const isPanoramico = isTodos && i === lista.length - 1 && lista.length >= 6;
    const cls = ['gallery-item', isDestaque ? 'destaque' : '', isPanoramico ? 'panoramico' : '']
      .filter(Boolean).join(' ');

    return `
      <a class="${cls}" href="projeto.html?id=${p.id}" data-categoria="${p.categoria}">
        <div class="gallery-bg" style="background-image:url('${p.fotoPrincipal}')"></div>
        <div class="gallery-overlay">
          <div class="gallery-label">${p.categoria} · ${p.atributos.local} · ${p.atributos.ano}</div>
          <div class="gallery-title">${p.titulo}</div>
        </div>
        ${p.destaque && isTodos ? '<div class="gallery-tag">Destaque</div>' : ''}
      </a>`;
  }).join('');
}

function filterTab(el) {
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderGallery(el.textContent.trim());
}

/* ---- CARROSSEL DE DEPOIMENTOS ---- */
let current = 0;
const TOTAL_SLIDES = 2; // 4 cards, mostrando 3 por vez = 2 posições

function getSlideWidth() {
  const track = document.getElementById('track');
  if (!track || !track.children.length) return 0;
  return track.children[0].offsetWidth + 20; // largura + gap
}

function slide(dir) {
  current = Math.max(0, Math.min(TOTAL_SLIDES - 1, current + dir));
  updateCarrossel();
}

function goTo(index) {
  current = index;
  updateCarrossel();
}

function updateCarrossel() {
  const track = document.getElementById('track');
  if (track) {
    track.style.transform = `translateX(-${current * getSlideWidth()}px)`;
  }
  document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === current);
  });
}

/* ---- FORMULÁRIO → WHATSAPP ---- */
function submitForm() {
  const nome  = document.querySelector('input[type=text]').value.trim();
  const tel   = document.querySelector('input[type=tel]').value.trim();
  const tipo  = document.querySelector('select').value;
  const msg   = document.querySelector('textarea').value.trim();

  if (!nome) {
    alert('Por favor, informe seu nome.');
    return;
  }

  const texto = `Olá Priscila! Tenho interesse em um projeto.\n\nNome: ${nome}\nTelefone: ${tel}\nTipo: ${tipo}\nSobre o projeto: ${msg}`;
  const url   = `https://wa.me/5527992792600?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');
}

/* ---- INICIALIZAÇÃO ---- */
onProjetosCarregados(() => renderGallery('Todos'));

/* ---- SCROLL SUAVE NA NAVEGAÇÃO ---- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const alvo = document.querySelector(link.getAttribute('href'));
    if (alvo) alvo.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ---- DRAWER ---- */
function openDrawer() {
  const d  = document.getElementById('drawer');
  const ov = document.getElementById('drawerOverlay');
  const hb = document.getElementById('hamburger');
  if (d)  d.classList.add('open');
  if (ov) ov.classList.add('active');
  if (hb) hb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  const d  = document.getElementById('drawer');
  const ov = document.getElementById('drawerOverlay');
  const hb = document.getElementById('hamburger');
  if (d)  d.classList.remove('open');
  if (ov) ov.classList.remove('active');
  if (hb) hb.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  const hamburger     = document.getElementById('hamburger');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const drawerClose   = document.getElementById('drawerClose');

  if (hamburger)     hamburger.addEventListener('click', () => {
    const d = document.getElementById('drawer');
    d && d.classList.contains('open') ? closeDrawer() : openDrawer();
  });
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);
  if (drawerClose)   drawerClose.addEventListener('click', closeDrawer);
});

/* ---- PONTO ATIVO AO ROLAR ---- */
const sections = ['projetos', 'sobre', 'depoimentos', 'contato'];
const dotLinks = document.querySelectorAll('.nav-link');
const navEl    = document.querySelector('nav');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 140;

  if (navEl) navEl.classList.toggle('scrolled', window.scrollY > 60);

  let current = '';
  sections.forEach(id => {
    const sec = document.getElementById(id);
    if (sec && scrollY >= sec.offsetTop) current = id;
  });

  dotLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
});
