/* AEDBM Consultants — shared behaviour for the Team, Projects and Clients pages.
   All content is in the HTML; this file only adds the menu, reveal animations and the project filter. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* nav */
const nav = $('#nav'), burger = $('#burger'), navLinks = $('#navLinks');
const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 40);
onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
$$('.reveal').forEach(n => io.observe(n));

/* project filter (projects page only) */
const filters = $$('#projFilters .filter'), cards = $$('#projGrid .card');
function setFilter(key) {
  filters.forEach(n => { n.classList.toggle('is-active', n.dataset.key === key); n.setAttribute('aria-selected', n.dataset.key === key); });
  let shown = 0;
  cards.forEach(c => {
    const show = key === 'all' || c.dataset.cat === key;
    c.hidden = !show;
    if (show) c.style.setProperty('--i', Math.min(shown++, 12));
  });
  $('#projNote').textContent = `Showing ${shown} of ${cards.length} projects`;
}
filters.forEach(b => b.addEventListener('click', () => setFilter(b.dataset.key)));
