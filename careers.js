/* AEDBM Consultants — careers page.
   JOBS below are SAMPLE listings to be replaced with real openings. They are rendered by this
   script on purpose: move them into careers.html (with JobPosting schema) once they are real. */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };

// SAMPLE DATA — replace with real openings
const JOBS = [
  { title: 'Design Engineer — Structural', tools: 'ETABS, SAFE, STAAD Pro', team: 'Structural', office: 'Bengaluru', exp: '2 – 5 years' },
  { title: 'BIM Engineer — MEP', tools: 'Revit MEP, BIM 360', team: 'BIM & CAD', office: 'Bengaluru', exp: '2 – 4 years' },
  { title: 'HVAC Design Engineer', tools: 'HAP, Revit', team: 'MEP', office: 'Bengaluru', exp: '3 – 6 years' },
  { title: 'Electrical Design Engineer — HT & LT', tools: 'ETAP, AutoCAD', team: 'MEP', office: 'Hyderabad', exp: '3 – 6 years' },
  { title: 'CADD Engineer — Structural', tools: 'AutoCAD, Revit Structure', team: 'BIM & CAD', office: 'Hyderabad', exp: '1 – 3 years' },
  { title: 'Architect — Industrial Projects', tools: 'Revit, SketchUp', team: 'Architecture', office: 'Chennai', exp: '3 – 7 years' },
  { title: 'Estimation & Quantity Surveyor', tools: 'Tender documents, BOQ', team: 'Estimation & QS', office: 'Chennai', exp: '2 – 5 years' },
  { title: 'Site Project Coordinator', tools: 'Industrial project sites', team: 'Project management', office: 'Chennai', exp: '4 – 8 years' },
  { title: 'Graduate Engineer Trainee', tools: 'Civil, mechanical or electrical', team: 'All teams', office: 'Bengaluru', exp: '0 – 1 year' },
];
const OFFICES = ['All offices', 'Bengaluru', 'Chennai', 'Hyderabad'];

/* nav */
const nav = $('#nav'), burger = $('#burger'), navLinks = $('#navLinks');
const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 40);
onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

/* jobs */
const tabs = $('#officeTabs'), list = $('#jobList'), roleSelect = $('#roleSelect');
OFFICES.forEach((o, i) => {
  const n = i === 0 ? JOBS.length : JOBS.filter(j => j.office === o).length;
  const b = el('button', 'tab', `${o}<sup>${String(n).padStart(2, '0')}</sup>`);
  b.setAttribute('role', 'tab'); b.addEventListener('click', () => setOffice(i)); tabs.append(b);
});
function setOffice(i) {
  $$('.tab', tabs).forEach((n, k) => { n.classList.toggle('is-active', k === i); n.setAttribute('aria-selected', k === i); });
  const jobs = i === 0 ? JOBS : JOBS.filter(j => j.office === OFFICES[i]);
  $('#jobCount').textContent = `${jobs.length} open position${jobs.length === 1 ? '' : 's'} — ${OFFICES[i]}`;
  list.innerHTML = '<div class="job job--head"><span>Role</span><span>Team</span><span>Office</span><span>Experience</span><span></span></div>' +
    (jobs.length ? jobs.map((j, k) => `<div class="job" style="--i:${k}">
      <span class="job__title"><strong>${j.title}</strong><span>${j.tools}</span></span>
      <span class="job__team">${j.team}</span><span class="job__office">${j.office}</span><span class="job__exp">${j.exp}</span>
      <a class="job__apply" href="#apply" data-role="${j.title}">Apply <svg><use href="#arrow"/></svg></a></div>`).join('')
    : '<p class="jobs__empty">No openings in this office right now.</p>');
}
setOffice(0);
roleSelect.innerHTML = JOBS.map(j => `<option>${j.title}</option>`).join('') + '<option>General application</option>';
list.addEventListener('click', e => { const a = e.target.closest('.job__apply'); if (a) roleSelect.value = a.dataset.role; });

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$$('.reveal').forEach(n => io.observe(n));

/* form (sample only) */
$('#applyForm').addEventListener('submit', e => { e.preventDefault(); $('#applyMsg').textContent = 'Sample site — applications are not being collected yet.'; });
