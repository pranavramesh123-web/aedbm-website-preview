/* AEDBM Consultants — sample site interactions.
   All figures and project details below come from the two company profiles. */

const IMG = 'assets/img/';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };

/* ---------------- data ---------------- */

const SLIDES = [
  { img: 'hero-safran.jpg', pos: 'center 60%', tab: 'Aerospace', title: ['Factories', 'engineered', 'to <em>perform.</em>'],
    name: 'Safran HAL Aircraft Engines', place: 'Greenfield manufacturing unit, Bengaluru', status: 'Completed',
    specs: [['Built-up area', '13,000 m²'], ['Scope', 'ASMEP + D&B'], ['Timeline', '2021 – 2023'], ['Sector', 'Aerospace']] },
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

const CLIENTS = ['Hindustan Coca-Cola Beverages', 'Reliance Consumer Products', 'Prestige Group', 'Marico', 'TVS Motor', 'Ashok Leyland', 'Safran HAL Aircraft Engines', 'ZF', 'PPG Asian Paints', 'Hindalco', 'Sundaram Clayton', 'Endurance Technologies', 'Assetz Group', 'SBR Group', 'Kitex Garments', 'Switch Mobility'];

const DISCIPLINES = [
  { name: 'Architecture', img: 'marico-foodshop.jpg', cap: 'Marico foods block · Jalgaon',
    desc: 'Feasibility studies, surveys, master planning, architectural design and interiors, shaped around the process and the people inside.' },
  { name: 'Structural engineering', img: 'clear-span.jpg', cap: '34 m clear-span beam · Bengaluru',
    desc: 'Concrete and steel, from long-span portals and post-tensioned flat slabs to shells, domes and high-rise towers in seismic zones 4 and 5.' },
  { name: 'Electrical', img: 'bim-pune.jpg', fit: false, cap: 'Services model · HCCB Pune',
    desc: 'HT and LT distribution, power system analysis in ETAP, lighting to specified lux levels and fully routed cable trays.' },
  { name: 'HVAC', img: 'bim-hvac.jpg', fit: true, cap: 'HVAC BIM · Telangana',
    desc: 'Hourly load analysis in HAP, ventilation design, clean-room standards and worker-comfort studies for production floors.' },
  { name: 'Fire protection', img: 'bim-filling.jpg', fit: true, cap: 'Filling area services · Sanand',
    desc: 'Fire fighting systems designed in from concept and coordinated with structure and every other service.' },
  { name: 'Water supply & public health', img: 'sanand-road.jpg', cap: 'Utilities corridor · Sanand',
    desc: 'Raw, soft and treated water networks, drainage, and sewage and effluent treatment plants (STP / ETP).' },
  { name: 'Utility & industrial piping', img: 'bim-piping.jpg', fit: false, cap: 'Utility piping with OEM equipment · Telangana',
    desc: 'Steam, condensate, compressed air, fuel and refrigeration lines, modelled together with vendor-supplied OEM equipment.' },
  { name: 'Tendering & site coordination', img: 'vslc.jpg', cap: 'VSLC warehousing · Pollivakkam',
    desc: 'Tender drawings, bid documents and analysis, contractor recommendation, then supervision through to final certification.' },
  { name: 'BIM coordination in Revit', img: 'bim-refrig.jpg', fit: true, cap: 'Refrigeration room · Sanand',
    desc: 'All disciplines in one federated model, with clash detection in BIM 360 before a single drawing is issued for construction.' },
];

// [client, project, BUA, unit, scope, timeline]
const SECTORS = [
  { name: 'Beverage', rows: [
    ['Reliance Consumer Products', '<b>Greenfield beverage plant</b>, Kurnool', '1,00,000', 'm²', 'ASMEP', '2025 – Present'],
    ['Reliance Consumer Products', '<b>Greenfield beverage plant</b>, Surat', '80,000', 'm²', 'ASMEP', '2025 – Present'],
    ['Hindustan Coca-Cola Beverages', '<b>Greenfield beverage plant</b>, Telangana', '1,06,132', 'm²', 'ASMEP', '2023 – 2026'],
    ['Hindustan Coca-Cola Beverages', '<b>ASSP and CSD line</b>, Sanand', '50,000', 'm²', 'ASMEP', '2017 – 2024'],
    ['Hindustan Coca-Cola Beverages', '<b>ASSP line</b>, Nemam', '20,000', 'm²', 'ASMEP', '2022 – 2023'],
    ['Hindustan Coca-Cola Beverages', '<b>ASSP lines 1 &amp; 2</b>, Srikalahasti', '18,300', 'm²', 'ASMEP', '2022 – 2024'],
    ['Hindustan Coca-Cola Beverages', '<b>ASSP expansions</b>, Goblej', '10,000', 'm²', 'ASMEP', '2017 – 2018'],
    ['Hindustan Coca-Cola Beverages', '<b>ASSP line</b>, Pune', '7,150', 'm²', 'ASMEP', '2021 – 2022'],
    ['Bengal Beverages', '<b>Bottling plant</b>', '50,100', 'm²', 'ASMEP', '2023 – Present'],
    ['Diamond Beverages', '<b>ASSP line</b>, Kolkata', '21,000', 'm²', 'ASMEP', '2025 – Present'],
    ['EPIC Agro Products', '<b>Greenfield project</b>, Begusarai', '5,000', 'm²', 'ASMEP', '2025 – Present'],
  ]},
  { name: 'Automotive', rows: [
    ['TVS Motor', '<b>Hosur</b> — engine and vehicle assembly (Plants I–III), paint shop, three-wheeler plant, export warehouse, ETP', '59,900', 'm²', 'AS', '2016 – 2025'],
    ['TVS Motor', '<b>Mysore</b> — new store building and G+2 warehouse', '30,050', 'm²', 'AS', '2016 – 2019'],
    ['Sundaram Clayton', '<b>Oragadam</b> — Phase I &amp; II expansion, production block', '81,600', 'm²', 'ASMEP', '2017 – 2018'],
    ['Ashok Leyland', '<b>Hosur</b> — load body mounting shed, engine assembly, tyre assembly, canteen', '47,000', 'm²', 'AS', '2018 – 2024'],
    ['Ashok Leyland', '<b>Technical Centre, Vellivoyalchavadi</b> — chassis dynamometer facility, anechoic chamber, prototype workshop, substation', '6,465', 'm²', 'ASMEP', '2018 – 2025'],
    ['ZF', '<b>Mappedu</b> — test track, hemi-anechoic chamber and workshop', '45,400', 'm²', 'ASE', '2023 – 2024'],
    ['Endurance Technologies', '<b>Manufacturing facilities</b>, Chennai and Mambakkam', '37,000', 'm²', 'ASMEP', '2020 – Present'],
    ['MLR Motors', '<b>Ancillary and assembly buildings</b>', '18,600', 'm²', 'AS', '2020 – Present'],
    ['Harita Fehrer', '<b>Production block expansion</b>, Hosur', '3,969', 'm²', 'ASMEP', '2017 – 2018'],
    ['WABCO India', '<b>Production block expansion</b>, Mahindra World City', '2,772', 'm²', 'ASMEP', '2018 – 2019'],
  ]},
  { name: 'FMCG', rows: [
    ['Marico', '<b>Perundurai</b> — plant expansion, boiler house and additions', '20,700', 'm²', 'ASMEP', '2022 – 2023'],
    ['Marico', '<b>Guwahati</b> — production plant and farm tanks', '12,000', 'm²', 'ASMEP', '2017 – 2018'],
    ['Marico', '<b>Jalgaon</b> — foods and oil manufacturing, brownfield addition', '9,000', 'm²', 'ASMEP', '2021 – 2022'],
    ['Marico', '<b>Pondicherry</b> — oil manufacturing, 2,000 KL farm tank', '6,500', 'm²', 'ASMEP', '2021 – 2025'],
    ['Marico', '<b>Sanand</b> — hair oil and foods plants', '—', '', 'AS', '2017 – 2018'],
    ['Suguna Poultry (Kenya)', '<b>Feed mill, hatcheries and farm</b> — master plan, Kenya', '9,600', 'm²', 'AS', '2018 – 2019'],
    ['Suguna Poultry (Kenya)', '<b>Farm</b>, Kenya', '9,700', 'm²', 'AS', '2018 – 2019'],
  ]},
  { name: 'Warehousing', rows: [
    ['Assetz Group', '<b>Warehousing at Nelamangala — I</b>', '1,98,979', 'm²', 'ASMEP', '2023 – Present'],
    ['Assetz Group', '<b>Warehousing at Nelamangala — II</b>', '99,914', 'm²', 'ASMEP', '2023 – Present'],
    ['VSLC', '<b>11 warehouses at Pollivakkam</b>, Phase 1', '1,36,718', 'm²', 'MEP', '2022'],
    ['VSLC', '<b>Warehouse at Pollivakkam</b> on 36 acres, Phase 2', '90,000', 'm²', 'ASMEP', '2023 – Present'],
    ['VSLC', '<b>Warehouse at Penukonda</b> on 15 acres', '40,000', 'm²', 'ASMEP', '2019 – 2021'],
  ]},
  { name: 'Aerospace & manufacturing', rows: [
    ['Safran HAL Aircraft Engines', '<b>Greenfield manufacturing unit</b>, Bengaluru', '13,000', 'm²', 'ASMEP + D&amp;B', '2021 – 2023'],
    ['AMS', '<b>Greenfield master planning</b> — manufacturing facility', '60,000', 'm²', 'ASMEP', '2023 – Present'],
    ['Kitex Garments', '<b>Garment manufacturing unit</b>', '2,80,000', 'm²', 'S', '2023 – Present'],
    ['PPG Asian Paints', '<b>Sriperumbudur plant</b> — SOD and APD', '1,631', 'm²', 'SMEP', '2019'],
  ]},
  { name: 'Metals', rows: [
    ['TPL / Aditya Birla', '<b>Hindalco</b> — Lapanga', '1,24,525', 'm²', "Owner's engineer", '2023 – 2025'],
    ['TPL / Aditya Birla', '<b>Hindalco</b> — Hirakud', '12,789', 'm²', "Owner's engineer", '2023 – 2025'],
    ['TPL / Vedanta', '<b>Ductile iron manufacturing facility</b>', '0.4', 'MTPA', "Owner's engineer", '2023 – Present'],
  ]},
  { name: 'EV & electronics', rows: [
    ['Switch Mobility', '<b>Charging stations for BMTC</b>, Bengaluru', '8', 'sites', 'ASMEP', '2022 – 2023'],
    ['Switch Mobility', '<b>EV charging infrastructure for BEST</b> at Colaba and Kurla', '2', 'sites', 'ASMEP', '2023'],
    ['Vertelo – OHM Mobility', '<b>EV infrastructure</b> — Bengaluru, Chennai and Coimbatore', '3', 'sites', 'ASMEP', '2024 – Present'],
    ['Karbonn Mobiles', '<b>Manufacturing facility</b>, Tirupati', '18,000', 'm²', 'ASMEP', '2020'],
  ]},
];

// cat: ind | com | past ; f = featured
const PROJECTS = [
  { f: 1, cat: 'ind', img: 'safran-night.jpg', name: 'Safran HAL Aircraft Engines', place: 'Bengaluru · Aerospace', tag: 'Completed 2023', specs: ['13,000 m²', 'ASMEP + D&B', 'Greenfield'] },
  { f: 1, cat: 'com', img: 'goldengrove-2.jpg', name: 'Prestige Golden Grove', place: 'Hyderabad · Residential', tag: 'Ongoing', live: 1, specs: ['2B + 3P + 52 floors', '140 lakh ft²', 'Structural'] },
  { f: 1, cat: 'ind', img: 'hccb-sanand-3d.jpg', name: 'HCCB Sanand Plant', place: 'Gujarat · Beverage', tag: '2017 – 2024', specs: ['50,000 m²', 'ASMEP', 'ASSP & CSD lines'] },
  { f: 1, cat: 'com', img: 'forum-mall.jpg', name: 'Prestige Forum Mall', place: 'Hyderabad · Retail', tag: 'Ongoing', live: 1, specs: ['3B + G + 5', '18 lakh ft²', 'Structural'] },
  { f: 1, cat: 'ind', img: 'marico-jalgaon.jpg', name: 'Marico Jalgaon', place: 'Maharashtra · FMCG', tag: '2021 – 2022', specs: ['9,000 m²', 'ASMEP', 'Brownfield'] },
  { f: 1, cat: 'com', img: 'federal-bank.jpg', name: 'Federal Bank', place: 'Commercial office', tag: 'Ongoing', live: 1, specs: ['1B + G + 6', 'Structural'] },
  { f: 1, cat: 'com', img: 'highfields.jpg', name: 'Prestige High Fields', place: 'Hyderabad · Residential', tag: 'Completed', specs: ['3B + 32 floors', '65 lakh ft²', 'Mivan · SMEP'] },
  { f: 1, cat: 'ind', img: 'vslc.jpg', name: 'VSLC Warehousing', place: 'Pollivakkam · Logistics', tag: '2022', specs: ['11 warehouses', '1,36,718 m²', 'MEP'] },
  { f: 1, cat: 'past', img: 'icc.jpg', name: 'International Convention Centre', place: 'Hyderabad · Past experience', tag: 'Landmark', specs: ['6 lakh ft²', 'Long-span structure'] },

  { cat: 'ind', img: 'hero-hccb.jpg', name: 'HCCB Greenfield Beverage Plant', place: 'Telangana · Beverage', tag: '2023 – 2026', live: 1, specs: ['1,06,132 m²', 'ASMEP', 'BIM'] },
  { cat: 'ind', img: 'ashok-leyland.jpg', name: 'Ashok Leyland Technical Centre', place: 'Vellivoyalchavadi · Automotive', tag: '2018 – 2025', specs: ['Chassis dynamometer', '6,465 m²', 'ASMEP'] },
  { cat: 'ind', img: 'sundaram.jpg', name: 'Sundaram Clayton', place: 'Oragadam · Automotive', tag: '2017 – 2018', specs: ['81,600 m²', 'ASMEP'] },
  { cat: 'ind', img: 'marico-refinery.jpg', name: 'Marico Refinery', place: 'Jalgaon · FMCG', tag: 'Completed', specs: ['Oil manufacturing', 'ASMEP'] },
  { cat: 'ind', img: 'ppg.jpg', name: 'PPG Asian Paints', place: 'Chennai · Paints', tag: '2019', specs: ['SOD & APD', 'SMEP'] },
  { cat: 'ind', img: 'sanand-filling.jpg', name: 'HCCB Sanand — Filling Hall', place: 'Gujarat · Beverage', tag: 'Completed', specs: ['Process hall', 'ASMEP'] },

  { cat: 'com', img: 'tranquil.jpg', name: 'Prestige Tranquil', place: 'Hyderabad · Residential', tag: 'Completed', specs: ['4 towers', '3B + G + 34', 'Structural'] },
  { cat: 'com', img: 'renai.jpg', name: 'Renai Medicity', place: 'Thrissur · Healthcare', tag: 'Ongoing', live: 1, specs: ['2B + G + 10', '5.2 lakh ft²', 'Structural'] },
  { cat: 'com', img: 'pes-college.jpg', name: 'PES Degree College', place: 'Bengaluru · Education', tag: 'Ongoing', live: 1, specs: ['2B + G + 6', 'Structural'] },
  { cat: 'com', img: 'yashoda.jpg', name: 'Yashoda Hospital', place: 'Hyderabad · Healthcare', tag: 'Completed', specs: ['3B + 12 floors', '26 lakh ft²', 'Structural'] },
  { cat: 'com', img: 'skywalk.jpg', name: 'BBMP Skywalk', place: 'Bengaluru · Infrastructure', tag: 'Ongoing', live: 1, specs: ['Pedestrian skywalk', 'Structural'] },
  { cat: 'com', img: 'vanshika-trigon.jpg', name: 'Vanshika Trigon', place: 'Bengaluru · Residential', tag: 'Ongoing', live: 1, specs: ['2B + G + 13', 'Structural'] },
  { cat: 'com', img: 'ivy-league.jpg', name: 'Prestige Ivy League', place: 'Hyderabad · Residential', tag: 'Completed', specs: ['18 floors', '8 lakh ft²', 'SMEP'] },
  { cat: 'com', img: 'sbr-earth-sky.jpg', name: 'SBR Earth & Sky', place: 'Bengaluru · Residential', tag: 'Completed', specs: ['2 towers · B + G + 6', '5 lakh ft²', 'SMEP'] },

  { cat: 'past', img: 'park-hotel.jpg', name: 'Park Hotel', place: 'Hyderabad · Hospitality', tag: 'UNITECH Award 2010', specs: ['3.5 lakh ft²', 'Outstanding concrete structure'] },
  { cat: 'past', img: 'forum-sujana.jpg', name: 'Forum Sujana Mall', place: 'Hyderabad · Retail', tag: 'Landmark', specs: ['18 lakh ft²', '12-screen multiplex'] },
  { cat: 'past', img: 'infosys-pune.jpg', name: 'Infosys', place: 'Pune · IT campus', tag: 'Landmark', specs: ['Software development block'] },
  { cat: 'past', img: 'bits.jpg', name: 'BITS Pilani', place: 'Hyderabad · Education', tag: 'Landmark', specs: ['Campus'] },
  { cat: 'past', img: 'icc-hall.jpg', name: 'ICC — Main Hall', place: 'Hyderabad · Convention', tag: 'Landmark', specs: ['Column-free hall'] },
];

const FILTERS = [['feat', 'Featured'], ['ind', 'Industrial'], ['com', 'Commercial'], ['past', 'Past experience']];

const MODELS = [
  ['bim-piping.jpg', 'Utility piping with OEM equipment', 'HCCB · Telangana'],
  ['bim-hvac.jpg', 'HVAC ducting', 'HCCB · Telangana'],
  ['bim-refrig.jpg', 'Refrigeration room', 'HCCB · Sanand'],
  ['bim-filling.jpg', 'Filling area services', 'HCCB · Sanand'],
  ['bim-ppg.jpg', 'Process ventilation', 'PPG Asian Paints · Chennai'],
];

const TOOLS = [
  ['Revit', '3D modelling across all disciplines'],
  ['BIM 360', 'Collaboration and clash detection'],
  ['ETABS, SAFE & SAP2000', 'Analysis and design of complex structures'],
  ['STAAD Pro Suite', 'Structural analysis and design'],
  ['Midas GTS NX', 'Geotechnical analysis and slope stability'],
  ['ETAP', 'Power system analysis'],
  ['HAP 6.2', 'Hourly analysis program for HVAC'],
  ['AutoCAD & GstarCAD', '2D and 3D multi-disciplinary drafting'],
  ['SketchUp', 'Concept and massing models'],
];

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

/* ---------------- hero ---------------- */
const slidesEl = $('#heroSlides'), tabsEl = $('#heroTabs'), titleEl = $('#heroTitle'), cardEl = $('.hero__card');
const DUR = 7000; let cur = -1, timer;
SLIDES.forEach((s, i) => {
  const d = el('div', 'hero__slide'); d.style.backgroundImage = `url(${IMG}${s.img})`; d.style.backgroundPosition = s.pos; slidesEl.append(d);
  const b = el('button', 'hero__tab', `<i></i><span class="mono">0${i + 1} — ${s.tab}</span><strong>${s.name}</strong>`);
  b.setAttribute('role', 'tab'); b.style.setProperty('--dur', DUR + 'ms');
  b.addEventListener('click', () => go(i)); tabsEl.append(b);
});
function go(i) {
  if (i === cur) return; cur = i; const s = SLIDES[i];
  $$('.hero__slide').forEach((n, k) => n.classList.toggle('is-active', k === i));
  $$('.hero__tab').forEach((n, k) => { n.classList.remove('is-active'); void n.offsetWidth; n.classList.toggle('is-active', k === i); n.setAttribute('aria-selected', k === i); });
  titleEl.innerHTML = s.title.map((l, k) => `<span class="ln" style="--i:${k}"><span>${l}</span></span>`).join(' ');
  $('#cardIdx').textContent = `0${i + 1} / 0${SLIDES.length}`;
  $('#cardStatus').textContent = s.status;
  $('#cardName').textContent = s.name; $('#cardPlace').textContent = s.place;
  $('#cardSpecs').innerHTML = s.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  cardEl.classList.remove('is-swap'); void cardEl.offsetWidth; cardEl.classList.add('is-swap');
  clearTimeout(timer); timer = setTimeout(() => go((cur + 1) % SLIDES.length), DUR);
}
go(0);

/* ---------------- clients marquee ---------------- */
const track = $('#clientTrack');
track.innerHTML = [...CLIENTS, ...CLIENTS].map(c => `<span>${c}</span>`).join('');

/* ---------------- disciplines ---------------- */
const viewer = $('#discViewer'), dList = $('#discList');
viewer.innerHTML = DISCIPLINES.map((d, i) => `<img src="${IMG}${d.img}" alt="" loading="lazy" class="${d.fit ? 'is-fit' : ''}">`).join('') + '<span class="tag mono" id="discTag"></span><figcaption class="mono" id="discCap"></figcaption>';
DISCIPLINES.forEach((d, i) => {
  const li = el('li', 'disc__item reveal');
  li.style.setProperty('--d', (i * 0.04) + 's');
  li.innerHTML = `<button class="disc__btn" aria-expanded="false"><span class="disc__n">0${i + 1}</span><span class="disc__name">${d.name}</span><span class="disc__arrow"><svg><use href="#arrow"/></svg></span><span class="disc__desc">${d.desc}</span></button>`;
  const pick = () => setDisc(i);
  li.addEventListener('mouseenter', pick); li.firstChild.addEventListener('focus', pick); li.firstChild.addEventListener('click', pick);
  dList.append(li);
});
function setDisc(i) {
  $$('.disc__item').forEach((n, k) => { n.classList.toggle('is-active', k === i); n.firstChild.setAttribute('aria-expanded', k === i); });
  $$('img', viewer).forEach((n, k) => n.classList.toggle('is-active', k === i));
  $('#discCap').textContent = DISCIPLINES[i].cap; $('#discTag').textContent = `0${i + 1} / 0${DISCIPLINES.length}`;
}
setDisc(0);

/* ---------------- sector register ---------------- */
const sTabs = $('#sectorTabs'), sTable = $('#sectorTable');
SECTORS.forEach((s, i) => {
  const b = el('button', 'tab', `${s.name}<sup>${String(s.rows.length).padStart(2, '0')}</sup>`);
  b.setAttribute('role', 'tab'); b.addEventListener('click', () => setSector(i)); sTabs.append(b);
});
function setSector(i) {
  const s = SECTORS[i];
  $$('.tab', sTabs).forEach((n, k) => { n.classList.toggle('is-active', k === i); n.setAttribute('aria-selected', k === i); });
  $('#sectorCount').textContent = `${s.name} — ${s.rows.length} commissions listed`;
  sTable.innerHTML = '<div class="row row--head" role="row"><span>Client</span><span>Project</span><span>Built-up area</span><span>Scope</span><span>Timeline</span></div>' +
    s.rows.map((r, k) => `<div class="row" role="row" style="--i:${k}">
      <span class="row__client">${r[0]}</span><span class="row__proj">${r[1]}</span>
      <span class="row__bua">${r[2]}<small>${r[3]}</small></span>
      <span class="row__scope"><span>${r[4]}</span></span>
      <span class="row__time${/Present/.test(r[5]) ? ' is-live' : ''}">${r[5]}</span></div>`).join('');
}
setSector(0);

/* ---------------- projects ---------------- */
const pFilters = $('#projFilters'), pGrid = $('#projGrid');
FILTERS.forEach(([key, label]) => {
  const b = el('button', 'filter', label); b.dataset.key = key; b.setAttribute('role', 'tab');
  b.addEventListener('click', () => setFilter(key)); pFilters.append(b);
});
function setFilter(key) {
  $$('.filter', pFilters).forEach(n => { n.classList.toggle('is-active', n.dataset.key === key); n.setAttribute('aria-selected', n.dataset.key === key); });
  const list = PROJECTS.filter(p => key === 'feat' ? p.f : p.cat === key);
  pGrid.innerHTML = list.map((p, k) => `<article class="card${k === 0 ? ' is-lead' : ''}" style="--i:${k}" tabindex="0">
    <img src="${IMG}${p.img}" alt="${p.name}, ${p.place}" loading="lazy">
    <span class="card__tag mono${p.live ? ' is-live' : ''}">${p.tag}</span>
    <div class="card__body"><span class="mono">${p.place}</span><h3>${p.name}</h3>
    <ul class="card__specs">${p.specs.map(s => `<li>${s}</li>`).join('')}</ul></div></article>`).join('');
  $('#projNote').textContent = `Showing ${list.length} of ${PROJECTS.length} projects`;
}
setFilter('feat');

/* ---------------- BIM + tools ---------------- */
$('#bimMosaic').innerHTML = MODELS.map(([img, t, s], i) => `<figure class="model reveal" style="--d:${i * 0.06}s"><div class="model__img"><img src="${IMG}${img}" alt="${t} — ${s}" loading="lazy"></div><figcaption>${t}<span class="mono">${s}</span></figcaption></figure>`).join('');
$('#toolsList').innerHTML = TOOLS.map(([n, d]) => `<li><strong>${n}</strong><span>${d}</span></li>`).join('');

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

/* ---------------- enquiry form (sample only) ---------------- */
$('#enquiry').addEventListener('submit', e => {
  e.preventDefault();
  $('#formMsg').textContent = 'Sample site — this form is not connected yet.';
});
