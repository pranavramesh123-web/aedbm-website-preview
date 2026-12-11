/* AEDBM Consultants — home page interactions.
   All content (projects, sector register, disciplines, FAQ) lives in index.html so that
   search engines and AI crawlers can read it without running JavaScript.
   This file only adds behaviour: slider, tabs, filters, reveal animations. */

const IMG = 'assets/img/';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };

/* ---------------- nav ---------------- */
const nav = $('#nav'), burger = $('#burger'), navLinks = $('#navLinks');
const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 40);
onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
navLinks.addEventListener('click', e => { if (e.target.tagName === 'A') { navLinks.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); document.body.style.overflow = ''; } });

/* ---------------- hero ----------------
   The first slide is written into index.html; keep it in step with SLIDES[0]. */
const SLIDES = [
  { img: 'hero-safran.jpg', pos: 'center 60%', tab: 'Aerospace', title: ['Factories', 'engineered', 'to <em>perform.</em>'],
    name: 'Safran HAL Aircraft Engines', place: 'Greenfield manufacturing unit, Bengaluru', status: 'Completed',
    specs: [['Built-up area', '13,000 m²'], ['Scope', 'ASMEP + D&amp;B'], ['Timeline', '2021 – 2023'], ['Sector', 'Aerospace']] },
  { img: 'hero-goldengrove.jpg', pos: 'center 40%', tab: 'High-rise', title: ['The structure', 'behind the', '<em>skyline.</em>'],
    name: 'Prestige Golden Grove', place: '2 basements + 3 podiums + 52 floors, Hyderabad', status: 'Ongoing',
    specs: [['Built-up area', '140 lakh ft²'], ['Scope', 'Structural'], ['Height', '52 floors'], ['Sector', 'Residential']] },
  { img: 'hero-hccb.jpg', pos: 'center 55%', tab: 'Beverage', title: ['Greenfield', 'plants, fully', '<em>coordinated.</em>'],
    name: 'Hindustan Coca-Cola Beverages', place: 'Greenfield beverage plant, Telangana', status: '2023 – 2026',
    specs: [['Built-up area', '1,06,132 m²'], ['Scope', 'ASMEP'], ['Delivery', 'BIM in Revit'], ['Sector', 'FMCG']] },
  { img: 'hero-pes.jpg', pos: 'center 45%', tab: 'Institutional', title: ['Campuses', 'designed', 'to <em>endure.</em>'],
    name: 'PES University', place: 'Degree college and hostels, Bengaluru', status: 'Ongoing',
    specs: [['Built-up area', '4,00,000 ft²'], ['Scope', 'Structural'], ['Blocks', 'College + 2 hostels'], ['Sector', 'Education']] },
];
const slidesEl = $('#heroSlides'), tabsEl = $('#heroTabs'), titleEl = $('#heroTitle'), cardEl = $('.hero__card');
const DUR = 7000; let cur = -1, timer;
SLIDES.forEach((s, i) => {
  if (!slidesEl.children[i]) { const d = el('div', 'hero__slide'); d.style.backgroundImage = `url(${IMG}${s.img})`; d.style.backgroundPosition = s.pos; slidesEl.append(d); }
  const b = el('button', 'hero__tab', `<i></i><span class="mono">0${i + 1} — ${s.tab}</span><strong>${s.name}</strong>`);
  b.setAttribute('role', 'tab'); b.style.setProperty('--dur', DUR + 'ms');
  b.addEventListener('click', () => go(i)); tabsEl.append(b);
});
function go(i, initial) {
  if (i === cur) return; cur = i; const s = SLIDES[i];
  $$('.hero__slide').forEach((n, k) => n.classList.toggle('is-active', k === i));
  $$('.hero__tab').forEach((n, k) => { n.classList.remove('is-active'); void n.offsetWidth; n.classList.toggle('is-active', k === i); n.setAttribute('aria-selected', k === i); });
  if (!initial) {
    titleEl.innerHTML = s.title.map((l, k) => `<span class="ln" style="--i:${k}"><span>${l}</span></span>`).join(' ');
    $('#cardIdx').textContent = `0${i + 1} / 0${SLIDES.length}`;
    $('#cardStatus').textContent = s.status;
    $('#cardName').textContent = s.name; $('#cardPlace').textContent = s.place;
    $('#cardSpecs').innerHTML = s.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    cardEl.classList.remove('is-swap'); void cardEl.offsetWidth; cardEl.classList.add('is-swap');
  }
  clearTimeout(timer); timer = setTimeout(() => go((cur + 1) % SLIDES.length), DUR);
}
go(0, true);

/* ---------------- clients marquee ---------------- */
const track = $('#clientTrack');
[...track.children].forEach(n => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.append(c); });

/* ---------------- disciplines ---------------- */
const viewer = $('#discViewer'), discItems = $$('.disc__item'), discImgs = $$('img', viewer);
function setDisc(i) {
  discItems.forEach((n, k) => { n.classList.toggle('is-active', k === i); $('.disc__btn', n).setAttribute('aria-expanded', k === i); });
  discImgs.forEach((n, k) => n.classList.toggle('is-active', k === i));
  $('#discCap').textContent = discImgs[i].alt; $('#discTag').textContent = `0${i + 1} / 0${discItems.length}`;
}
discItems.forEach((li, i) => {
  const pick = () => setDisc(i), btn = $('.disc__btn', li);
  li.addEventListener('mouseenter', pick); btn.addEventListener('focus', pick); btn.addEventListener('click', pick);
});

/* ---------------- sector register ---------------- */
const sTabs = $$('#sectorTabs .tab'), sPanels = $$('#sectorTable .reg');
function setSector(i) {
  sTabs.forEach((n, k) => { n.classList.toggle('is-active', k === i); n.setAttribute('aria-selected', k === i); });
  sPanels.forEach((p, k) => { p.hidden = k !== i; });
  $('#sectorCount').textContent = `${sPanels[i].dataset.sector} — ${$$('tbody tr', sPanels[i]).length} commissions listed`;
}
sTabs.forEach((b, i) => b.addEventListener('click', () => setSector(i)));

/* ---------------- projects ---------------- */
const filters = $$('#projFilters .filter'), cards = $$('#projGrid .card');
function setFilter(key) {
  filters.forEach(n => { n.classList.toggle('is-active', n.dataset.key === key); n.setAttribute('aria-selected', n.dataset.key === key); });
  let shown = 0;
  cards.forEach(c => {
    const show = key === 'feat' ? c.hasAttribute('data-feat') : c.dataset.cat === key;
    c.hidden = !show;
    c.classList.toggle('is-lead', show && shown === 0);
    if (show) c.style.setProperty('--i', shown++);
  });
  $('#projNote').textContent = `Showing ${shown} of ${cards.length} projects`;
}
filters.forEach(b => b.addEventListener('click', () => setFilter(b.dataset.key)));

/* ---------------- reveal + counters ---------------- */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('is-in'); io.unobserve(e.target);
  $$('[data-count]', e.target).forEach(count);
}), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$$('.reveal').forEach(n => io.observe(n));

function count(n) {
  const target = +n.dataset.count, dec = +(n.dataset.dec || 0), t0 = performance.now(), dur = 1600;
  const step = t => {
    const p = Math.min(1, (t - t0) / dur), v = target * (1 - Math.pow(1 - p, 4));
    n.textContent = v.toFixed(dec);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------------- active nav link ---------------- */
const secIo = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) $$('a', navLinks).forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('section[id]').forEach(s => secIo.observe(s));

/* ---------------- enquiry form ----------------
   Enquiries are emailed through FormSubmit (formsubmit.co), a form-to-email relay.
   FORM_EMAIL is the TEST recipient for the demo: change it to rajendra@aedbm.com before go-live.
   Each new recipient (and each new site address) has to click the one-time "Activate Form"
   link FormSubmit emails on the first submission.
   The Google Sheet + email version is ready in form-backend/google-apps-script.js for later. */
const FORM_EMAIL = 'pranav@agentminds.ai';
const FORM_ENDPOINT = FORM_EMAIL ? 'https://formsubmit.co/ajax/' + FORM_EMAIL : '';
const enquiry = $('#enquiry'), formMsg = $('#formMsg');
enquiry.addEventListener('submit', async e => {
  e.preventDefault();
  if (!enquiry.reportValidity()) return;
  if (!FORM_ENDPOINT) { formMsg.textContent = 'This form is not connected yet. Please email rajendra@aedbm.com.'; return; }
  const btn = $('button[type=submit]', enquiry), v = n => enquiry.elements[n].value.trim();
  btn.disabled = true; formMsg.textContent = 'Sending…';
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        _subject: 'New website enquiry: ' + v('name') + (v('company') ? ' (' + v('company') + ')' : ''),
        _template: 'table',
        _honey: v('website'),
        Name: v('name'),
        Company: v('company') || '-',
        email: v('email'),
        'Project type': v('type'),
        Brief: v('brief') || '-',
        'Sent from': location.origin + location.pathname,
      }),
    });
    const out = await res.json();
    if (String(out.success) !== 'true') throw new Error(out.message || 'Not sent');
    enquiry.reset();
    formMsg.textContent = 'Thank you. Your enquiry has been sent and we will be in touch shortly.';
  } catch (err) {
    formMsg.textContent = /activat/i.test(err.message)
      ? 'Almost there: this form is waiting for its one-time activation. Please try again in a few minutes.'
      : 'Sorry, that did not send. Please email rajendra@aedbm.com or call +91 99025 53651.';
  } finally { btn.disabled = false; }
});
