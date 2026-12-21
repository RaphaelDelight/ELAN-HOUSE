/* ==========================================================================
   ÉLAN HOUSE — Vanilla JavaScript Interactions
   Zero frameworks. Accessible, lightweight, progressive enhancement.
   ========================================================================== */

const SUITES = [
  {
    id: 'horizon-oceanfront',
    category: 'oceanfront',
    categoryLabel: 'Oceanfront',
    title: 'Horizon Oceanfront Suite',
    size: 92,
    occupancy: 'Up to 2 guests',
    view: 'Direct Sea & Plunge Pool',
    rate: 1280,
    image: '/src/assets/images/elan_oceanfront_suite_1797857629495.jpg',
    alt: 'Horizon Oceanfront Suite featuring sculpted travertine headboard and sunlit sea-view terrace plunge pool',
    summary:
      'Sun-washed travertine interiors open across floor-to-ceiling sheer linen curtains onto a private plunge pool poised above the sea.',
    description:
      'Designed around morning light and salt air, the Horizon Oceanfront Suite balances quiet tactile luxury with uninterrupted sea views. A hand-carved travertine wall anchors the king platform bed, leading to a limestone soaking tub and heated infinity plunge terrace.',
    amenities: [
      'Heated private plunge pool',
      'Hand-carved travertine bath',
      'Unbleached Belgian linens',
      'Daily breakfast at Atelier Solis',
      'Private terrace loungers',
      'Complimentary thermal bathhouse',
    ],
  },
  {
    id: 'cliff-reflection-villa',
    category: 'cliff',
    categoryLabel: 'Cliff & Pool',
    title: 'Cliffside Reflection Villa',
    size: 138,
    occupancy: 'Up to 3 guests',
    view: 'Misty Headland & Horizon',
    rate: 1690,
    image: '/src/assets/images/elan_cliff_villa_1797857630167.jpg',
    alt: 'Cliffside Reflection Villa with warm teak ceiling, linen daybed, and private infinity pool overlooking coastal palms',
    summary:
      'An indoor-outdoor sanctuary framed in warm espresso teak and hand-dressed limestone above an infinity reflection basin.',
    description:
      'Tucked privately along the headland path, this standalone villa merges living lounge and stone deck into a single breezy pavilion. Dusk settles directly across the reflection pool while a dedicated villa host curates evening cocktails and turndown rituals.',
    amenities: [
      '12-meter infinity reflection pool',
      'Dedicated villa host service',
      'Outdoor rain shower garden',
      'Espresso teak dining loggia',
      'Curated vinyl & acoustics',
      'Priority yacht charter booking',
    ],
  },
  {
    id: 'skyline-penthouse',
    category: 'penthouse',
    categoryLabel: 'Penthouse',
    title: 'Belvedere Rotunda Penthouse',
    size: 215,
    occupancy: 'Up to 4 guests',
    view: '270° Panoramic Evening Vista',
    rate: 2850,
    image: '/assets/aistudio/image_a72b810b.png',
    alt: 'Belvedere Rotunda Penthouse with curved floor-to-ceiling windows, marble floors, ivory lounge seating, and gold accents',
    summary:
      'A sweeping circular salon wrapped in floor-to-ceiling glazing, Calacatta marble, warm champagne brass, and a private parlor.',
    description:
      'Occupying the highest architectural crown of the house, the Belvedere Rotunda Penthouse pairs sculptural ivory upholstery and gold-lit coffered ceilings with a private freestanding soaking sanctuary and direct elevator entry for complete discretion.',
    amenities: [
      'Private keyed elevator foyer',
      '270-degree curved glass salon',
      'Calacatta marble soaking suite',
      'Private wine & spirits cabinet',
      'Airport chauffeur round-trip',
      'In-suite chef tasting option',
    ],
  },
  {
    id: 'colonnade-terrace-suite',
    category: 'cliff',
    categoryLabel: 'Cliff & Pool',
    title: 'Colonnade Pool Sanctuary',
    size: 118,
    occupancy: 'Up to 2 guests',
    view: 'Limestone Cove & Olive Grove',
    rate: 1490,
    image: '/src/assets/images/elan_architectural_exterior_1797857629514.jpg',
    alt: 'Colonnade Pool Sanctuary overlooking the Mediterranean limestone cliffside cove and olive terrace',
    summary:
      'Set beside the shaded travertine colonnade with direct private steps toward the olive terrace and calm morning swimming cove.',
    description:
      'Favored by returning guests who prize quiet morning swims, the Colonnade Pool Sanctuary opens directly to sheltered stone arcades and sea-scented olive trees. Louvered espresso shutters filter the afternoon sun into cool rhythmic shadows.',
    amenities: [
      'Direct cove stairway access',
      'Shaded travertine loggia',
      'Espresso timber privacy shutters',
      'Artisan espresso & tea larder',
      'Late check-out when available',
      'Two daily wellness classes',
    ],
  },
];

const EXPERIENCES = [
  {
    meta: 'Daily  ·  08:00 – 21:00  ·  Private Suites Available',
    title: 'The Travertine Bathhouse',
    description:
      'Fed by mineral-warmed spring water beneath a slatted limestone skylight, our bathhouse pairs three sequential soaking basins with cold cedar plunges, sound stillness rooms, and wild-harvested botanical body rituals tailored to the season.',
    image: '/src/assets/images/elan_wellness_spa_1797857632110.jpg',
    alt: 'Sunlit monolithic travertine thermal soaking pool inside the Élan House spa sanctuary',
  },
  {
    meta: 'By Charter  ·  Half or Full Day  ·  Up to 8 Guests',
    title: 'Private Coastal Voyages',
    description:
      'Board our classic restored wooden motor yacht from the stone jetty below the cliffs. Captains chart quiet anchorages unreachable by road, complete with chilled coastal vintages, linen towels, and a wood-fired lunch prepared onboard.',
    image: '/src/assets/images/elan_destination_coast_1797857631569.jpg',
    alt: 'Classic white wooden motor yacht anchored in a secluded turquoise cove below sandstone cliffs at sunset',
  },
  {
    meta: 'Evenings  ·  19:00 – 22:30  ·  28 Intimate Seats',
    title: 'Cellar & Hearth Dining',
    description:
      'Descend into the arched plaster vaults of Atelier Solis for a slow progression of coastal crudos, olive-wood roasted catch, and low-intervention Mediterranean bottles selected directly from family estates.',
    image: '/src/assets/images/elan_fine_dining_1797857631159.jpg',
    alt: 'Candlelit dining table inside arched plaster room overlooking twilight sea',
  },
  {
    meta: 'Dawn & Dusk  ·  Complimentary for Residents',
    title: 'Horizon Stillness & Ritual',
    description:
      'Begin the morning beside the quiet infinity pavilion with unhurried breathwork, herbal infusions steeped from terrace rosemary, and private twilight swims beneath the open timber canopy.',
    image: '/assets/aistudio/image_69e5b0fb.png',
    alt: 'Serene twilight infinity pool and open timber pavilion facing calm ocean horizon',
  },
];

const DESTINATIONS = [
  {
    house: 'Uluwatu Cliffside',
    coords: '8.8291° S, 115.0849° E  ·  Bali, Indonesia',
    name: 'Élan House Uluwatu',
    description:
      'Perched sixty meters above the Indian Ocean, our flagship sanctuary frames twilight horizons through cantilevered teak pavilions, private reflection pools, and coral-stone stairways descending to a quiet cove.',
    season: 'April – October',
    count: '14 Cliff Villas',
    rate: '$1,280 / night',
    image: '/assets/aistudio/image_69e5b0fb.png',
    alt: 'Twilight infinity pool pavilion overlooking palms and Indian Ocean at Élan House Uluwatu',
  },
  {
    house: 'Ravello Terrace',
    coords: '40.6489° N, 14.6117° E  ·  Amalfi Coast, Italy',
    name: 'Élan House Ravello',
    description:
      'Carved into sunlit limestone cliffs above terraced olive groves and lemon gardens, Ravello pairs travertine colonnades with direct access to a sheltered turquoise cove and our flagship wooden yacht.',
    season: 'May – October',
    count: '10 Limestone Suites',
    rate: '$1,490 / night',
    image: '/src/assets/images/elan_destination_coast_1797857631569.jpg',
    alt: 'Golden hour coastal cliffs and wooden motor yacht at Élan House Ravello',
  },
  {
    house: 'Comporta Dunes',
    coords: '38.3806° N, 8.7859° W  ·  Alentejo, Portugal',
    name: 'Élan House Comporta',
    description:
      'A whisper-quiet Atlantic retreat woven between wild pine forests and pale golden dunes. Timber boardwalks connect private sand-toned suites to open-fire dining beneath wide evening skies.',
    season: 'June – September',
    count: '5 Dune Houses',
    rate: '$1,340 / night',
    image: '/src/assets/images/elan_cliff_villa_1797857630167.jpg',
    alt: 'Open teak terrace overlooking misty horizon and infinity reflection pool at Élan House Comporta',
  },
  {
    house: 'Kyoto Valley',
    coords: '35.0116° N, 135.7681° E  ·  Arashiyama, Japan',
    name: 'Élan House Kyoto',
    description:
      'Tucked quietly along a moss-lined bamboo ridge, three private residences honor cedar joinery, mineral soaking baths, and seasonal kaiseki crafted in quiet dialogue with the changing hills.',
    season: 'March – May · Oct – Nov',
    count: '3 Garden Residences',
    rate: '$1,920 / night',
    image: '/src/assets/images/elan_wellness_spa_1797857632110.jpg',
    alt: 'Tranquil carved stone thermal soaking bath bathed in soft natural light at Élan House Kyoto',
  },
];

const TESTIMONIALS = [
  {
    quote:
      '“We arrived intending to stay four nights and extended to nine. Nothing announces itself loudly here — only the exact temperature of the bathhouse, the silence of the terrace at dawn, and staff who remember how you take your morning tea before you ask.”',
    author: 'Camille Laurent',
    meta: 'Architectural Editor, Paris  ·  Stayed in the Horizon Oceanfront Suite',
  },
  {
    quote:
      '“Atelier Solis alone merits the journey. Watching candlelight flicker across the plaster arches while sharing grilled sea bream caught that morning felt like being invited into a private home rather than a five-star dining room.”',
    author: 'Marcus Halvorsen',
    meta: 'Principal Architect, Copenhagen  ·  Stayed at Ravello Terrace',
  },
  {
    quote:
      '“Rarely does modern hospitality leave enough quiet space for you to truly rest. From the first moment on the wooden yacht to the evening stillness by the cliff pool, Élan House set a standard we will measure every future escape against.”',
    author: 'Priya Nair',
    meta: 'Gallery Director, London  ·  Stayed in the Cliffside Reflection Villa',
  },
];

const state = {
  filter: 'all',
  expIndex: 0,
  destIndex: 0,
  testimonialIndex: 0,
  inquiryType: 'stay',
  adults: 2,
  children: 0,
  selectedSuiteId: SUITES[0].id,
  lastFocused: null,
};

const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function formatCurrency(num) {
  return '$' + Math.round(num).toLocaleString('en-US');
}

function getDefaultDates() {
  const start = new Date();
  start.setDate(start.getDate() + 14);
  const end = new Date(start);
  end.setDate(end.getDate() + 3);
  const toISO = (d) => d.toISOString().split('T')[0];
  return { checkIn: toISO(start), checkOut: toISO(end) };
}

function calcNights(checkInStr, checkOutStr) {
  if (!checkInStr || !checkOutStr) return 0;
  const start = new Date(checkInStr + 'T00:00:00');
  const end = new Date(checkOutStr + 'T00:00:00');
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

/* ==========================================================================
   Image Error Safety Fallback
   ========================================================================== */
function attachImageFallbacks(root = document) {
  qsa('img', root).forEach((img) => {
    img.addEventListener(
      'error',
      () => {
        img.style.opacity = '0';
        const parent = img.parentElement;
        if (parent && !parent.querySelector('.img-fallback-label')) {
          const note = document.createElement('span');
          note.className = 'img-fallback-label';
          note.style.cssText =
            'position:absolute;inset:0;display:grid;place-items:center;padding:1.5rem;text-align:center;font-family:var(--font-serif);font-size:1.25rem;letter-spacing:0.06em;color:rgba(245,241,233,0.75);';
          note.textContent = img.alt || 'Élan House';
          parent.appendChild(note);
        }
      },
      { once: true }
    );
  });
}

/* ==========================================================================
   Announcement Bar & Scroll Header
   ========================================================================== */
function initChrome() {
  const announcement = qs('#announcementBar');
  const dismissBtn = qs('#dismissAnnouncement');
  const header = qs('#siteHeader');

  if (dismissBtn && announcement) {
    dismissBtn.addEventListener('click', () => {
      announcement.style.display = 'none';
    });
  }

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 48);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

/* ==========================================================================
   Mobile Drawer
   ========================================================================== */
function initMobileDrawer() {
  const toggle = qs('#menuToggle');
  const drawer = qs('#mobileDrawer');
  const closeBtn = qs('#menuClose');
  if (!toggle || !drawer || !closeBtn) return;

  const open = () => {
    state.lastFocused = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('modal-open');
    closeBtn.focus();
  };

  const close = () => {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('modal-open');
    if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
      state.lastFocused.focus();
    }
  };

  toggle.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  qsa('a, button[data-open-reserve]', drawer).forEach((el) => {
    el.addEventListener('click', () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('modal-open');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      close();
    }
  });
}

/* ==========================================================================
   Suites Grid, Filter & Detail Modal
   ========================================================================== */
function renderSuites() {
  const grid = qs('#suitesGrid');
  if (!grid) return;

  const list =
    state.filter === 'all' ? SUITES : SUITES.filter((s) => s.category === state.filter);

  grid.innerHTML = list
    .map(
      (suite) => `
      <article class="suite-card" data-suite-id="${suite.id}">
        <div class="media-frame aspect-4-3">
          <img
            src="${suite.image}"
            alt="${suite.alt}"
            class="cover-img"
            loading="lazy"
            referrerpolicy="no-referrer"
          />
        </div>
        <div class="suite-card-meta">
          <span>${suite.categoryLabel} &nbsp;·&nbsp; ${suite.view}</span>
          <span class="tabular">${suite.size} m²</span>
        </div>
        <h3 class="suite-card-title">${suite.title}</h3>
        <p class="suite-card-desc">${suite.summary}</p>
        <div class="suite-card-footer">
          <div class="suite-price tabular">
            ${formatCurrency(suite.rate)} <span>/ night</span>
          </div>
          <div class="suite-actions">
            <button type="button" class="link-underline" data-view-suite="${suite.id}">View Details</button>
            <button type="button" class="btn-outline-dark" data-reserve-suite="${suite.id}">Reserve</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  attachImageFallbacks(grid);

  qsa('[data-view-suite]', grid).forEach((btn) => {
    btn.addEventListener('click', () => openSuiteModal(btn.dataset.viewSuite));
  });

  qsa('[data-reserve-suite]', grid).forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedSuiteId = btn.dataset.reserveSuite;
      openReserveDrawer('stay', { suiteId: btn.dataset.reserveSuite });
    });
  });
}

function initSuiteFilters() {
  qsa('[data-suite-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.suiteFilter;
      qsa('[data-suite-filter]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderSuites();
    });
  });
}

function openSuiteModal(suiteId) {
  const suite = SUITES.find((s) => s.id === suiteId);
  const modal = qs('#suiteModal');
  if (!suite || !modal) return;

  state.lastFocused = document.activeElement;
  state.selectedSuiteId = suite.id;

  qs('#suiteModalImg').src = suite.image;
  qs('#suiteModalImg').alt = suite.alt;
  qs('#suiteModalCategory').textContent = suite.categoryLabel;
  qs('#suiteModalTitle').textContent = suite.title;
  qs('#suiteModalSpecs').textContent = `${suite.size} m²  ·  ${suite.occupancy}  ·  ${suite.view}`;
  qs('#suiteModalDesc').textContent = suite.description;
  qs('#suiteModalRate').textContent = `${formatCurrency(suite.rate)} / night`;
  qs('#suiteModalAmenities').innerHTML = suite.amenities
    .map((item) => `<li>${item}</li>`)
    .join('');

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  qs('#suiteModalClose').focus();
}

function closeSuiteModal() {
  const modal = qs('#suiteModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
    state.lastFocused.focus();
  }
}

function initSuiteModal() {
  const modal = qs('#suiteModal');
  if (!modal) return;
  qs('#suiteModalClose').addEventListener('click', closeSuiteModal);
  qs('#suiteModalReserveBtn').addEventListener('click', () => {
    const id = state.selectedSuiteId;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    openReserveDrawer('stay', { suiteId: id });
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeSuiteModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeSuiteModal();
  });
}

/* ==========================================================================
   Experiences Switcher
   ========================================================================== */
function initExperiences() {
  const tabs = qsa('[data-exp-index]');
  const img = qs('#expImage');
  const meta = qs('#expMeta');
  const title = qs('#expTitle');
  const desc = qs('#expDescription');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.expIndex);
      if (idx === state.expIndex) return;
      state.expIndex = idx;
      const data = EXPERIENCES[idx];

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      img.style.opacity = '0.25';
      setTimeout(() => {
        img.src = data.image;
        img.alt = data.alt;
        meta.textContent = data.meta;
        title.textContent = data.title;
        desc.textContent = data.description;
        img.style.opacity = '1';
      }, 170);
    });
  });
}

/* ==========================================================================
   Destination Showcase Switcher
   ========================================================================== */
function setDestination(idx) {
  const data = DESTINATIONS[idx];
  if (!data) return;
  state.destIndex = idx;

  qsa('[data-dest-index]').forEach((t) => {
    const active = Number(t.dataset.destIndex) === idx;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });

  const bg = qs('#destImage');
  bg.style.opacity = '0.25';
  setTimeout(() => {
    bg.src = data.image;
    bg.alt = data.alt;
    qs('#destCoords').textContent = data.coords;
    qs('#destName').textContent = data.name;
    qs('#destDesc').textContent = data.description;
    qs('#destSeason').textContent = data.season;
    qs('#destCount').textContent = data.count;
    qs('#destRate').textContent = data.rate;
    bg.style.opacity = '1';
  }, 190);
}

function initDestinations() {
  qsa('[data-dest-index]').forEach((tab) => {
    tab.addEventListener('click', () => setDestination(Number(tab.dataset.destIndex)));
  });

  qs('#destReserveBtn')?.addEventListener('click', () => {
    const house = DESTINATIONS[state.destIndex].house;
    openReserveDrawer('stay', { house });
  });

  qsa('[data-jump-dest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.jumpDest);
      setDestination(idx);
      qs('#destinations')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ==========================================================================
   Guest Testimonials
   ========================================================================== */
function renderTestimonial(idx) {
  const data = TESTIMONIALS[idx];
  const quote = qs('#testimonialQuote');
  const author = qs('#testimonialAuthor');
  const meta = qs('#testimonialMeta');
  const counter = qs('#testimonialCounter');
  if (!data || !quote) return;

  quote.style.opacity = '0';
  setTimeout(() => {
    quote.textContent = data.quote;
    author.textContent = data.author;
    meta.textContent = data.meta;
    counter.textContent = `0${idx + 1} / 0${TESTIMONIALS.length}`;
    quote.style.opacity = '1';
  }, 160);
}

function initTestimonials() {
  qs('#prevTestimonial')?.addEventListener('click', () => {
    state.testimonialIndex =
      (state.testimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    renderTestimonial(state.testimonialIndex);
  });

  qs('#nextTestimonial')?.addEventListener('click', () => {
    state.testimonialIndex = (state.testimonialIndex + 1) % TESTIMONIALS.length;
    renderTestimonial(state.testimonialIndex);
  });
}

/* ==========================================================================
   Reservation Drawer & Live Pricing Engine
   ========================================================================== */
function setInquiryType(type) {
  state.inquiryType = type;
  qsa('[data-inquiry]').forEach((btn) => {
    const active = btn.dataset.inquiry === type;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const isStay = type === 'stay';
  const isDining = type === 'dining';

  qs('#suiteSelectGroup').classList.toggle('is-hidden', !isStay);
  qs('#seatingSelectGroup').classList.toggle('is-hidden', !isDining);
  qs('#checkOutGroup').classList.toggle('is-hidden', !isStay);
  qs('#addonsGroup').classList.toggle('is-hidden', !isStay);
  qs('#estimateBox').classList.toggle('is-hidden', !isStay);

  qs('#resDateLabel').textContent = isStay ? 'Check-in' : 'Preferred Date';
  qs('#reserveTitle').textContent = isStay
    ? 'Reservation Request'
    : isDining
      ? 'Atelier Solis Table'
      : 'Concierge Experience';

  updateEstimate();
}

function updateEstimate() {
  const suiteId = qs('#resSuite').value;
  const suite = SUITES.find((s) => s.id === suiteId) || SUITES[0];
  const checkIn = qs('#resCheckIn').value;
  const checkOut = qs('#resCheckOut').value;
  const nights = calcNights(checkIn, checkOut);
  const validNights = nights > 0 ? nights : 1;

  const subtotal = suite.rate * validNights;
  const addonsTotal = qsa('#addonsGroup input[type="checkbox"]:checked').reduce(
    (sum, input) => sum + Number(input.value || 0),
    0
  );
  const totalWithTax = (subtotal + addonsTotal) * 1.1;

  qs('#estimateSummary').textContent = `${validNights} ${validNights === 1 ? 'night' : 'nights'}  ·  ${suite.title}`;
  qs('#estimateSubtotal').textContent = formatCurrency(subtotal);
  qs('#estimateAddons').textContent = formatCurrency(addonsTotal);
  qs('#estimateAddonsRow').classList.toggle('is-hidden', addonsTotal === 0);
  qs('#estimateTotal').textContent = formatCurrency(totalWithTax);
}

function openReserveDrawer(type = 'stay', prefill = {}) {
  const drawer = qs('#reserveDrawer');
  if (!drawer) return;

  state.lastFocused = document.activeElement;
  qs('#reserveForm').classList.remove('is-hidden');
  qs('#reserveConfirmation').classList.add('is-hidden');
  qs('#reserveError').textContent = '';

  if (prefill.house) qs('#resHouse').value = prefill.house;
  if (prefill.suiteId) qs('#resSuite').value = prefill.suiteId;
  if (prefill.checkIn) qs('#resCheckIn').value = prefill.checkIn;
  if (prefill.checkOut) qs('#resCheckOut').value = prefill.checkOut;
  if (prefill.guests) {
    state.adults = Math.max(1, Math.min(6, Number(prefill.guests)));
    qs('#adultsVal').textContent = String(state.adults);
  }

  setInquiryType(type);

  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  qs('#reserveClose').focus();
}

function closeReserveDrawer() {
  const drawer = qs('#reserveDrawer');
  if (!drawer) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
    state.lastFocused.focus();
  }
}

function initReservationFlow() {
  const defaults = getDefaultDates();

  // Populate suite select
  const suiteSelect = qs('#resSuite');
  suiteSelect.innerHTML = SUITES.map(
    (s) => `<option value="${s.id}">${s.title} (${formatCurrency(s.rate)}/night)</option>`
  ).join('');

  // Seed default dates
  const barIn = qs('#barCheckIn');
  const barOut = qs('#barCheckOut');
  const resIn = qs('#resCheckIn');
  const resOut = qs('#resCheckOut');

  barIn.value = defaults.checkIn;
  barOut.value = defaults.checkOut;
  resIn.value = defaults.checkIn;
  resOut.value = defaults.checkOut;

  // Keep checkout min updated
  const syncMinDate = (inEl, outEl) => {
    inEl.addEventListener('change', () => {
      if (outEl.value <= inEl.value) {
        const next = new Date(inEl.value + 'T00:00:00');
        next.setDate(next.getDate() + 1);
        outEl.value = next.toISOString().split('T')[0];
      }
      outEl.min = inEl.value;
      updateEstimate();
    });
  };
  syncMinDate(barIn, barOut);
  syncMinDate(resIn, resOut);

  resOut.addEventListener('change', updateEstimate);
  suiteSelect.addEventListener('change', updateEstimate);
  qsa('#addonsGroup input[type="checkbox"]').forEach((cb) =>
    cb.addEventListener('change', updateEstimate)
  );

  // Hero quick booking bar submit
  qs('#heroBookingBar').addEventListener('submit', (e) => {
    e.preventDefault();
    openReserveDrawer('stay', {
      checkIn: barIn.value,
      checkOut: barOut.value,
      guests: qs('#barGuests').value,
      house: qs('#barHouse').value,
    });
  });

  // Global triggers
  qsa('[data-open-reserve]').forEach((btn) => {
    btn.addEventListener('click', () => openReserveDrawer(btn.dataset.openReserve));
  });

  // Drawer tabs
  qsa('[data-inquiry]').forEach((btn) => {
    btn.addEventListener('click', () => setInquiryType(btn.dataset.inquiry));
  });

  // Guest steppers
  qsa('.stepper-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.step;
      const delta = Number(btn.dataset.delta);
      if (target === 'adults') {
        state.adults = Math.max(1, Math.min(8, state.adults + delta));
        qs('#adultsVal').textContent = String(state.adults);
      } else {
        state.children = Math.max(0, Math.min(6, state.children + delta));
        qs('#childrenVal').textContent = String(state.children);
      }
    });
  });

  // Close controls
  const drawer = qs('#reserveDrawer');
  qs('#reserveClose').addEventListener('click', closeReserveDrawer);
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) closeReserveDrawer();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeReserveDrawer();
  });

  // Form submit with inline validation
  qs('#reserveForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const errorEl = qs('#reserveError');
    errorEl.textContent = '';

    const name = qs('#resName').value.trim();
    const email = qs('#resEmail').value.trim();
    const checkIn = qs('#resCheckIn').value;
    const checkOut = qs('#resCheckOut').value;
    const house = qs('#resHouse').value;

    if (!name) {
      errorEl.textContent = 'Please enter your full name.';
      qs('#resName').focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = 'Please enter a valid email address.';
      qs('#resEmail').focus();
      return;
    }

    if (state.inquiryType === 'stay' && calcNights(checkIn, checkOut) < 1) {
      errorEl.textContent = 'Check-out date must be after your check-in date.';
      qs('#resCheckOut').focus();
      return;
    }

    const ref = `ELN-${Math.floor(100000 + Math.random() * 899999)}`;
    const suite = SUITES.find((s) => s.id === suiteSelect.value) || SUITES[0];
    const nights = calcNights(checkIn, checkOut);
    const addons = qsa('#addonsGroup input[type="checkbox"]:checked').map(
      (i) => i.dataset.addon
    );

    qs('#confirmGuest').textContent = name.split(' ')[0];
    qs('#confirmRef').textContent = ref;
    qs('#confirmDetail').textContent = house;

    const rows = [
      ['Inquiry Type', state.inquiryType === 'stay' ? 'Suite Stay' : state.inquiryType === 'dining' ? 'Atelier Solis Table' : 'Concierge Experience'],
      ['Guests', `${state.adults} ${state.adults === 1 ? 'adult' : 'adults'}${state.children ? `, ${state.children} children` : ''}`],
      [state.inquiryType === 'stay' ? 'Dates' : 'Date', state.inquiryType === 'stay' ? `${checkIn} → ${checkOut} (${nights} nights)` : checkIn],
    ];

    if (state.inquiryType === 'stay') {
      rows.push(['Suite', suite.title]);
      if (addons.length) rows.push(['Enhancements', addons.join(', ')]);
      rows.push(['Estimated Total', qs('#estimateTotal').textContent]);
    } else if (state.inquiryType === 'dining') {
      rows.push(['Seating', qs('#resSeating').value]);
    }

    qs('#confirmSummary').innerHTML = rows
      .map(
        ([label, val]) =>
          `<div class="confirm-summary-row"><span>${label}</span><strong class="tabular">${val}</strong></div>`
      )
      .join('');

    qs('#reserveForm').classList.add('is-hidden');
    qs('#reserveConfirmation').classList.remove('is-hidden');
  });

  qs('#confirmResetBtn').addEventListener('click', () => {
    qs('#reserveConfirmation').classList.add('is-hidden');
    qs('#reserveForm').classList.remove('is-hidden');
  });

  qs('#confirmDoneBtn').addEventListener('click', closeReserveDrawer);
  updateEstimate();
}

/* ==========================================================================
   Newsletter Signup
   ========================================================================== */
function initNewsletter() {
  const form = qs('#newsletterForm');
  const input = qs('#newsletterEmail');
  const feedback = qs('#newsletterFeedback');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      feedback.textContent = 'Please enter a valid email address.';
      input.focus();
      return;
    }
    feedback.textContent = `Thank you — ${val} has been noted for seasonal dispatches.`;
    input.value = '';
  });
}

/* ==========================================================================
   Scroll-Triggered Reveals
   ========================================================================== */
function initScrollReveals() {
  const items = qsa('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Boot
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  attachImageFallbacks();
  initChrome();
  initMobileDrawer();
  renderSuites();
  initSuiteFilters();
  initSuiteModal();
  initExperiences();
  initDestinations();
  initTestimonials();
  initReservationFlow();
  initNewsletter();
  initScrollReveals();
});
