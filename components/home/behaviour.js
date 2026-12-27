/* Direct DOM and Web Animations code, kept outside React so motion never waits for a render.
   @param {AbortSignal} signal switches everything off when the page is left */
import { PROJECTS, TILE } from "@/lib/content";
import { glue } from "@/lib/glue";
import { masonry } from "@/lib/masonry";

export function start(/** @type {AbortSignal} */ signal) {
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const stacked = matchMedia('(max-width:899px)');
const EASE = 'cubic-bezier(.22,1,.36,1)';
const PATH = '/home/';
/* every listener dies with the page */
const on = (el, type, fn, o = {}) => el.addEventListener(type, fn, { ...o, signal });

const ICON = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="3" y="4.500" width="18" height="15" rx="2"/><circle cx="8.500" cy="9.500" r="1.500"/><path d="M3.500 17l5-4.500 3.500 3 4-4 4.500 4.500"/></svg>';
const media = (src, { cls = '', label = '', alt = '', lazy = true } = {}) => src
  ? `<img class="${cls}" src="${src}" alt="${alt}" draggable="false"${lazy ? ' loading="lazy"' : ''}>`
  : `<span class="ph ${cls}">${ICON}${label}</span>`;

/* "View Project" label trails the pointer */
{
  const tag = $('.follow'); let x = 0, y = 0, tx = 0, ty = 0, live = false, raf = 0;
  const step = () => {
    const k = calm ? 1 : .18; x += (tx - x) * k; y += (ty - y) * k;
    tag.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    raf = live || Math.abs(tx - x) + Math.abs(ty - y) > .3 ? requestAnimationFrame(step) : 0;
  };
  const show = v => { live = v; tag.classList.toggle('on', v); if (v && !raf) raf = requestAnimationFrame(step); };
  $$('.shots').forEach(s => {
    on(s, 'pointerenter', e => { if (e.pointerType !== 'mouse') return; x = tx = e.clientX; y = ty = e.clientY; show(true); });
    on(s, 'pointermove', e => { tx = e.clientX; ty = e.clientY; });
    on(s, 'pointerleave', () => show(false));
  });
  // the wheel can move a case out from under a still pointer
  on(window, 'scroll', () => { if (live && !document.elementFromPoint(tx, ty)?.closest('.shots')) show(false); }, { passive: true });
}

/* ---------- Selected works: masonry + filter ---------- */
const grid = $('#grid'), tabs = $('.tabs'), ink = $('.tab-ink');
let filter = 'All';
const shown = () => PROJECTS.filter(p => filter === 'All' || p.in.includes(filter));

const tileOf = new Map(PROJECTS.map(p => [p, $(`.tile[data-slug=${p.slug}]`)]));
PROJECTS.forEach(p => on($('button', tileOf.get(p)), 'click', () => { history.pushState(null, '', PATH + p.slug); sync(); }));

/* where each tile goes is decided in lib/masonry.ts; the answer is kept per filter and screen size */
const plans = new Map();
function layout(still) {
  const css = getComputedStyle(document.documentElement), cols = +css.getPropertyValue('--cols'), gap = parseFloat(css.getPropertyValue('--gap'));
  const w = (grid.clientWidth - gap * (cols - 1)) / cols, list = shown();
  if (w <= 0) return;
  const g = Math.round(gap / w * 200) / 200, key = [filter, cols, g].join();
  if (!plans.has(key)) plans.set(key, masonry(list.map(p => 1 / TILE[p.tile]), cols, g));
  const plan = plans.get(key), tops = Array(cols).fill(0);
  grid.classList.toggle('still', !!still);
  PROJECTS.filter(p => !list.includes(p)).forEach(p => tileOf.get(p).classList.add('off'));
  // top to bottom, so that each column adds up in whole pixels
  list.map((p, i) => ({ p, ...plan[i] })).sort((a, b) => a.y - b.y).forEach(({ p, col }) => {
    const el = tileOf.get(p), was = !el.classList.contains('off'), h = w / TILE[p.tile], y = tops[col];
    const place = () => Object.assign(el.style, { width: w + 'px', height: h + 'px', transform: `translate(${col * (w + gap)}px,${y}px)` });
    if (!was) { el.style.transition = 'none'; place(); void el.offsetWidth; el.style.transition = ''; } else place();
    el.classList.remove('off'); tops[col] += h + gap;
  });
  grid.style.height = Math.max(0, Math.max(...tops) - gap) + 'px';
  if (still) { void grid.offsetWidth; grid.classList.remove('still'); }
}
function moveInk() {
  const b = $('[aria-pressed=true]', tabs); ink.style.width = b.offsetWidth + 'px'; ink.style.transform = `translateX(${b.offsetLeft}px)`;
}
$$('button', tabs).forEach(b => {
  on(b, 'click', () => {
    filter = b.dataset.filter; $$('button', tabs).forEach(o => o.setAttribute('aria-pressed', o === b)); moveInk(); layout();
    tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  });
});
const gridSize = new ResizeObserver(() => { layout(true); moveInk(); }); gridSize.observe(grid); gridSize.observe(tabs);
document.fonts?.ready.then(moveInk);

const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
layout(true); $$('.rise').forEach(e => seen.observe(e));

/* ---------- Popup ---------- */
const pop = $('.pop'), stage = $('#stage'), thumbs = $('#thumbs'), rail = $('.rail'), full = $('#full');
const back = $('.arrow.left'), fwd = $('.arrow.right'), prevP = $('#prev-project'), nextP = $('#next-project');
const list = PROJECTS; // Next project always walks through every work, whatever the filter
let cur = null, at = 0, zoomed = false, flying = false;

const lock = v => {
  const bar = innerWidth - document.documentElement.clientWidth;
  document.documentElement.classList.toggle('lock', v); document.body.style.paddingRight = v && bar ? bar + 'px' : '';
  $('.top').style.paddingRight = '';
};
const run = (el, frames, ms = 500, o = {}) => el.animate(frames, { duration: calm ? 1 : ms, easing: EASE, fill: 'both', ...o });

/* size of an image inside the popup or full screen */
function fit(r, host) {
  let W, H;
  if (host === full) { W = innerWidth * (stacked.matches ? 1 : .88); H = innerHeight - (stacked.matches ? 0 : Math.min(200, innerHeight * .2)); }
  else if (stacked.matches) { W = stage.clientWidth; H = innerHeight * .64; }
  else { W = stage.clientWidth - (innerWidth < 1200 ? 80 : 120); H = stage.clientHeight; }
  const w = Math.min(W, H * r); return [w, w / r];
}
function size(el, host) {
  const [w, h] = fit(+el.dataset.r, host); el.style.width = w + 'px'; el.style.height = h + 'px';
  if (host === stage) stage.style.height = stacked.matches ? h + 'px' : '';
}
function slide(i, host) {
  const s = cur.shots[i], el = document.createElement('div');
  el.className = 'slide'; el.dataset.r = s.r;
  el.innerHTML = media(s.src, { lazy: false, label: `${i + 1} / ${cur.shots.length}`, alt: `${cur.title}, image ${i + 1}` })
    + '<button class="expand" type="button" aria-label="Full screen"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M6 1h7v7M8 13H1V6" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>';
  host.append(el); size(el, host); return el;
}
const live = host => $('.slide:not(.gone)', host);

/* change image: the old one leaves, the new one arrives from the side you are heading to */
function paint(host, dir) {
  const old = live(host), el = slide(at, host), d = dir * (stacked.matches ? stage.clientWidth * .3 : 48);
  if (old) {
    old.classList.add('gone');
    run(old, [{ opacity: 1, transform: getComputedStyle(old).transform }, { opacity: 0, transform: `translateX(${-d}px)` }], 260).onfinish = () => old.remove();
  }
  if (dir !== null) run(el, [{ opacity: 0, transform: `translateX(${d}px)` }, { opacity: 1, transform: 'none' }], 520, { fill: 'backwards' });
  return el;
}
function marks() {
  $$('button', thumbs).forEach((b, i) => b.setAttribute('aria-current', i === at));
  const b = $$('button', thumbs)[at], dot = $('.dot', thumbs);
  dot.style.transform = `translateX(${b.offsetLeft + b.offsetWidth / 2 - dot.offsetWidth / 2}px)`;
  rail.scrollTo({ left: b.offsetLeft - (rail.clientWidth - b.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  back.disabled = at === 0; fwd.disabled = at === cur.shots.length - 1;
  [at - 1, at + 1].forEach(i => { const s = cur.shots[i]?.src; if (s) new Image().src = s; });
}
function go(i) {
  if (!cur || i === at || i < 0 || i >= cur.shots.length) return false;
  const dir = Math.sign(i - at); at = i; paint(stage, dir); if (zoomed) { resetZoom(); paint(full, dir); } marks(); return true;
}
function fill(p) {
  cur = p; at = 0;
  $('#pop-title').textContent = glue(p.title); $('#pop-text').textContent = glue(p.text);
  $('#pop-tags').innerHTML = p.tags.map(t => `<li>${t}</li>`).join('');
  thumbs.innerHTML = p.shots.map((s, i) => `<button type="button" aria-label="Image ${i + 1}">${media(s.src, { label: '', lazy: false })}</button>`).join('') + '<span class="dot"></span>';
  $$('button', thumbs).forEach((b, i) => on(b, 'click', () => go(i)));
  const n = list.indexOf(p); prevP.disabled = n <= 0; nextP.disabled = n < 0 || n === list.length - 1;
}

/* image flies between its tile in the grid and its place in the popup */
function flight(el, tile, home) {
  const a = tile.getBoundingClientRect(), b = el.getBoundingClientRect();
  const from = `translate(${a.x + a.width / 2 - b.x - b.width / 2}px,${a.y + a.height / 2 - b.y - b.height / 2}px) scale(${a.width / b.width})`;
  const f = [{ transform: from }, { transform: 'none' }];
  return run(el, home ? f.reverse() : f, home ? 480 : 650);
}
const onScreen = el => { const r = el.getBoundingClientRect(); return r.bottom > 60 && r.top < innerHeight && !el.closest('.off'); };

function open(p) {
  stage.classList.remove('near'); flying = true; setTimeout(() => { flying = false; }, calm ? 0 : 650);
  $$('.slide', pop).forEach(s => s.remove());
  pop.getAnimations({ subtree: true }).forEach(a => a.cancel());
  lock(true); $('.pop-in').scrollTop = 0;
  if (!pop.open) pop.showModal(); pop.focus();
  fill(p); $('.pop-in').scrollTop = 0; const el = slide(0, stage); marks();
  const tile = $('button', tileOf.get(p));
  run($('.pop-bg'), [{ opacity: 0 }, { opacity: 1 }], 350, { easing: 'ease-out' });
  if (onScreen(tile)) { tile.style.opacity = 0; stage.style.overflow = 'visible'; stage.style.zIndex = 1; flight(el, tile).onfinish = e => { stage.style.overflow = stage.style.zIndex = tile.style.opacity = ''; e.target.cancel(); }; }
  else run(el, [{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], 500, { fill: 'backwards' });
  const side = stacked.matches ? 'translateY(16px)' : 'translateX(-24px)';
  (stacked.matches ? [$('.head'), $('.sheet')] : [$('.panel')]).forEach(e => run(e, [{ opacity: 0, transform: side }, { opacity: 1, transform: 'none' }], 600, { delay: calm ? 0 : 80, fill: 'backwards' }));
  [rail, $('.close')].forEach(e => run(e, [{ opacity: 0 }, { opacity: 1 }], 400, { delay: calm ? 0 : 220, fill: 'backwards' }));
}
let closing = false;
function shut() {
  if (!pop.open || closing) return; closing = true; if (zoomed) leaveFull(true);
  const p = cur, tile = $('button', tileOf.get(p)), el = live(stage), fly = at === 0 && $('.pop-in').scrollTop < 40 && onScreen(tile);
  [$('.panel'), $('.head'), $('.sheet'), rail, $('.close')].forEach(e => run(e, [{ opacity: 1 }, { opacity: 0 }], 200));
  run($('.pop-bg'), [{ opacity: 1 }, { opacity: 0 }], 420, { easing: 'ease-in-out' });
  if (fly) { tile.style.opacity = 0; stage.style.overflow = 'visible'; $('.pop-in').style.overflow = 'visible'; $('.expand', el).style.opacity = 0; }
  const last = fly ? flight(el, tile, true) : run(el, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.97)' }], 320);
  last.onfinish = () => {
    PROJECTS.forEach(q => { $('button', tileOf.get(q)).style.opacity = ''; }); pop.close(); lock(false); closing = false; cur = null; stage.style.overflow = $('.pop-in').style.overflow = '';
    pop.getAnimations({ subtree: true }).forEach(a => a.cancel()); $$('.slide', pop).forEach(s => s.remove());
    tile.focus({ preventScroll: true }); sync();
  };
}
function turn(p) {
  const dir = Math.sign(list.indexOf(p) - list.indexOf(cur)) || 1, bits = [...$$('.swap'), thumbs];
  if (zoomed) leaveFull(true);
  const outs = bits.map(e => run(e, [{ opacity: 1 }, { opacity: 0 }], 160));
  const token = turn.t = {};
  outs[0].onfinish = () => {
    if (turn.t !== token) return;
    fill(p); paint(stage, dir); marks();
    $('.pop-in').scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); $('.panel').scrollTop = 0;
    bits.forEach(e => { e.getAnimations().forEach(a => a.cancel()); run(e, [{ opacity: 0, transform: `translate${stacked.matches ? 'Y' : 'X'}(${dir * 12}px)` }, { opacity: 1, transform: 'none' }], 450, { fill: 'backwards' }); });
  };
}

/* address: /home/project-6 opens the popup, so every project has its own link */
function sync() {
  if (closing) return;
  const p = PROJECTS.find(q => PATH + q.slug === location.pathname);
  if (!p) return shut();
  if (!pop.open) open(p); else if (p !== cur) turn(p);
}
const leave = () => { history.pushState(null, '', '/'); shut(); };
const step = n => { const p = list[list.indexOf(cur) + n]; if (p) { history.replaceState(null, '', PATH + p.slug); sync(); } };
on(window, 'popstate', sync);
on(prevP, 'click', () => step(-1)); on(nextP, 'click', () => step(1));
on(back, 'click', () => go(at - 1)); on(fwd, 'click', () => go(at + 1));
on($('.close'), 'click', () => (zoomed ? leaveFull() : leave()));
on(pop, 'cancel', e => { e.preventDefault(); zoomed ? leaveFull() : leave(); });
on(pop, 'keydown', e => {
  if (e.key === 'Escape') { e.preventDefault(); zoomed ? leaveFull() : leave(); }
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); }
});

/* arrows stay hidden until the pointer is on the image (or level with it, on the way to an arrow), then lean towards it */
on(stage, 'pointerleave', () => stage.classList.remove('near'));
on(stage, 'pointermove', e => {
  if (e.pointerType !== 'mouse' || flying || !cur) return;
  const r = live(stage)?.getBoundingClientRect(); if (!r) return;
  stage.classList.toggle('near', e.clientY >= r.top && e.clientY <= r.bottom);
  if (calm) return;
  [back, fwd].forEach(a => {
    const s = stage.getBoundingClientRect(), cx = s.x + a.offsetLeft + 24, cy = s.y + a.offsetTop + 24, dx = e.clientX - cx, dy = e.clientY - cy, near = Math.hypot(dx, dy) < 90;
    a.style.setProperty('--mx', (near ? dx * .22 : 0) + 'px'); a.style.setProperty('--my', (near ? dy * .22 : 0) + 'px');
  });
});

/* swipe on touch screens */
{
  let x0 = 0, y0 = 0, el = null, moved = 0;
  on(stage, 'touchstart', e => { if (e.touches.length > 1) { el = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; el = live(stage); moved = 0; }, { passive: true });
  on(stage, 'touchmove', e => {
    if (!el) return; const dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0;
    if (!moved && Math.abs(dy) > Math.abs(dx)) { el = null; return; }
    const edge = (dx > 0 && at === 0) || (dx < 0 && at === cur.shots.length - 1); moved = dx; el.style.transform = `translateX(${dx * (edge ? .25 : 1)}px)`;
  }, { passive: true });
  const end = () => {
    if (!el || !moved) return; const m = moved, s = el; el = null;
    if (Math.abs(m) < 44 || !go(at - Math.sign(m))) { const t = s.style.transform; s.style.transform = ''; run(s, [{ transform: t }, { transform: 'none' }], 400, { fill: 'none' }); }
  };
  on(stage, 'touchend', end); on(stage, 'touchcancel', end);
}

/* ---------- Full screen + pinch zoom ---------- */
let z = 1, px = 0, py = 0;
const put = () => { const s = live(full); if (s) s.style.transform = z === 1 ? '' : `translate(${px}px,${py}px) scale(${z})`; };
function resetZoom() { z = 1; px = py = 0; }
function enterFull() {
  if (zoomed) return; zoomed = true; resetZoom(); full.hidden = false; pop.classList.add('is-full');
  const a = live(stage).getBoundingClientRect(), el = slide(at, full), b = el.getBoundingClientRect();
  run(full, [{ backgroundColor: 'transparent' }, {}], 350, { fill: 'none' });
  run(el, [{ transform: `translate(${a.x + a.width / 2 - b.x - b.width / 2}px,${a.y + a.height / 2 - b.y - b.height / 2}px) scale(${a.width / b.width})` }, { transform: 'none' }], 550, { fill: 'none' });
  $('.shrink').focus({ preventScroll: true });
}
function leaveFull(now) {
  if (!zoomed) return; zoomed = false; pop.classList.remove('is-full');
  const done = () => { if (zoomed) return; full.hidden = true; $$('.slide', full).forEach(s => s.remove()); full.getAnimations().forEach(a => a.cancel()); };
  if (now) return done();
  const el = live(full), a = live(stage).getBoundingClientRect(), from = getComputedStyle(el).transform; el.style.transform = '';
  const b = el.getBoundingClientRect();
  run(full, [{}, { backgroundColor: 'transparent' }], 380);
  run(el, [{ transform: from }, { transform: `translate(${a.x + a.width / 2 - b.x - b.width / 2}px,${a.y + a.height / 2 - b.y - b.height / 2}px) scale(${a.width / b.width})` }], 420).onfinish = done;
  $('.expand', live(stage)).focus({ preventScroll: true });
}
on(stage, 'click', e => { if (e.target.closest('.slide')) enterFull(); });
on($('.shrink'), 'click', () => leaveFull());
{
  const pts = new Map(); let d0 = 0, z0 = 1, sx = 0, sy = 0, drag = 0, tap = 0;
  const dist = () => { const [a, b] = [...pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  const clamp = () => { const s = live(full); if (!s) return; const mx = Math.max(0, (s.offsetWidth * z - innerWidth) / 2), my = Math.max(0, (s.offsetHeight * z - innerHeight) / 2); px = Math.min(mx, Math.max(-mx, px)); py = Math.min(my, Math.max(-my, py)); };
  on(full, 'pointerdown', e => {
    if (e.target.closest('.shrink')) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); drag = 0; sx = e.clientX; sy = e.clientY;
    if (pts.size === 2) { d0 = dist(); z0 = z; }
  });
  on(full, 'pointermove', e => {
    const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (pts.size === 2) { z = Math.min(4, Math.max(1, z0 * dist() / d0)); drag = 99; clamp(); put(); }
    else { drag = Math.max(drag, Math.hypot(e.clientX - sx, e.clientY - sy)); if (z > 1) { px += dx; py += dy; clamp(); put(); } }
  });
  const up = e => {
    if (!pts.delete(e.pointerId) || pts.size) return; const dx = e.clientX - sx;
    if (z === 1 && drag > 44 && drag < 99999 && Math.abs(dx) > 44 && d0 === 0) go(at - Math.sign(dx));
    else if (drag < 8) {
      if (e.pointerType === 'mouse') { if (e.target.closest('.slide')) leaveFull(); }
      else { const now = Date.now(); if (now - tap < 300) { z = z > 1 ? 1 : 2.2; px = py = 0; put(); tap = 0; } else tap = now; }
    }
    d0 = 0;
  };
  on(full, 'pointerup', up); on(full, 'pointercancel', e => pts.delete(e.pointerId));
}
on(window, 'resize', () => { if (cur) { size(live(stage), stage); if (zoomed) size(live(full), full); marks(); } });

/* ---------- Mobile menu and stubs ---------- */
const menu = $('.menu');
const closeMenu = () => { if (!menu.open) return; run(menu, [{ opacity: 1 }, { opacity: 0 }], 220).onfinish = e => { menu.close(); e.target.cancel(); if (!pop.open) lock(false); }; };
on($('.burger'), 'click', () => {
  lock(true); menu.showModal(); run(menu, [{ opacity: 0 }, { opacity: 1 }], 260, { fill: 'backwards' });
  $$('li', menu).forEach((li, i) => run(li, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], 520, { delay: calm ? 0 : 60 + i * 35, fill: 'backwards' }));
});
on($('[data-close]', menu), 'click', closeMenu);
on(menu, 'cancel', e => { e.preventDefault(); closeMenu(); });
on(matchMedia('(min-width:900px)'), 'change', e => { if (e.matches) closeMenu(); });

/* ---------- Contact panel: slides in from the right, its lines follow one after another ---------- */
const contact = $('.contact'), panel = $('.contact-panel'), shade = $('.contact-shade'), opener = $('.contact-btn');
const SLIDE = 'cubic-bezier(.76,0,.24,1)', OUT = 'cubic-bezier(.16,1,.3,1)';
let contactAnim = null;
function openContact() {
  if (contact.open) return;
  lock(true); contact.showModal();
  contactAnim?.forEach(a => a.cancel());
  contactAnim = [
    run(shade, [{ opacity: 0 }, { opacity: 1 }], 500, { easing: 'ease-out' }),
    run(panel, [{ transform: 'translateX(100%)' }, { transform: 'none' }], 800, { easing: SLIDE }),
    ...$$('.c-in', panel).map((el, i) => run(el, [{ opacity: 0, transform: 'translateX(48px)' }, { opacity: 1, transform: 'none' }], 900, { delay: calm ? 0 : 280 + i * 60, easing: OUT })),
  ];
  $('.x', panel).focus({ preventScroll: true });
}
function closeContact() {
  if (!contact.open || closing) return;
  contactAnim?.forEach(a => a.cancel());
  run(shade, [{ opacity: 1 }, { opacity: 0 }], 450, { easing: 'ease-in' });
  contactAnim = [run(panel, [{ transform: 'none' }, { transform: 'translateX(100%)' }], 600, { easing: SLIDE })];
  contactAnim[0].onfinish = () => { contact.close(); contactAnim = null; if (!pop.open && !menu.open) lock(false); opener.focus({ preventScroll: true }); };
}
on(opener, 'click', openContact);
$$('[data-dismiss]', contact).forEach(el => on(el, 'click', closeContact));
on(contact, 'cancel', e => { e.preventDefault(); closeContact(); });

const toast = $('.toast'); let toastT = 0;
function showToast(text) { (document.querySelector('dialog[open]') || document.body).append(toast); toast.textContent = text; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 2200); }
on(document, 'click', e => {
  const later = e.target.closest('[data-later]'), home = e.target.closest('[data-home]'), to = e.target.closest('[data-goto]');
  if (!later && !home && !to) return; e.preventDefault(); closeMenu(); if (later && contact.open) { showToast(later.dataset.later); return; }
  if (home) scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  if (to) setTimeout(() => document.getElementById(to.dataset.goto).scrollIntoView(), 240);
  if (later) showToast(later.dataset.later);
});

sync();
signal.addEventListener('abort', () => { gridSize.disconnect(); seen.disconnect(); clearTimeout(toastT); lock(false); });
}
