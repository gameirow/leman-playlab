/* ==========================================================================
   Léman PlayLab: Swiss Alps Tour, Bilingual Copy, Game Modals & Auto-Brain
   Edit SITE_CONFIG below with your real email, LinkedIn URL, and team photo.
   ========================================================================== */

const SITE_CONFIG = {
  email: 'hello@lemanplaylab.ch',          // <-- Replace with João's real email
  linkedin: 'https://www.linkedin.com',    // <-- Replace with João's LinkedIn URL
  teamPhoto: './media/group-photo.jpg',
};

const STOPS = [
  {
    id: 'overview',
    type: 'overview',
    label: { en: 'Lake Léman', fr: 'Lac Léman' },
    worldPos: [0, 0],
    camPos: [0, 23, 56],
    camLook: [0, 3.2, -3],
  },
  {
    id: 'circuit-chaos',
    type: 'game',
    num: '01',
    side: 'right',
    title: 'Circuit Chaos',
    url: './games/circuit-chaos/index.html',
    thumb: './media/thumb-circuit-chaos.jpg',
    worldPos: [-26, 15],
    labelY: 9.2,
    camPos: [-13, 15.5, 32],
    camLook: [-23.5, 6.2, 15],
    label: { en: 'Circuit Chaos', fr: 'Circuit Chaos' },
    badge: { en: 'Physics · Ages 7–11', fr: 'Physique · 7–11 ans' },
    pitch: {
      en: '<strong>Real electricity. Zero danger.</strong> Wire live circuits, trip real breakers, and watch physics respond the way it actually works.',
      fr: '<strong>Vraie électricité. Zéro danger.</strong> Câblez des circuits en direct, déclenchez les disjoncteurs et observez la vraie physique.'
    },
    foot: {
      en: 'Tailored to your syllabus · IB PYP · Swiss PER · UK KS2',
      fr: 'Adaptable à votre programme · IB PYP · PER · UK KS2'
    },
  },
  {
    id: 'linguatown',
    type: 'game',
    num: '02',
    side: 'left',
    title: 'LinguaTown',
    url: './games/linguatown/index.html',
    thumb: './media/thumb-linguatown.jpg',
    worldPos: [-28, -14],
    labelY: 9.4,
    camPos: [-13, 15, 4],
    camLook: [-26, 6.0, -14],
    label: { en: 'LinguaTown', fr: 'LinguaTown' },
    badge: { en: 'Languages · Ages 6–12', fr: 'Langues · 6–12 ans' },
    pitch: {
      en: '<strong>A village that speaks back.</strong> Walk a 3D Swiss square, talk to locals by voice or tap, and learn a language by living in it.',
      fr: '<strong>Un village qui vous répond.</strong> Parcourez la place en 3D, parlez aux habitants à la voix ou au toucher, et vivez la langue.'
    },
    foot: {
      en: 'Custom vocabulary & levels · Geneva FLE · DELF Prim · IB PYP',
      fr: 'Vocabulaire sur mesure · FLE Genève · DELF Prim · IB PYP'
    },
  },
  {
    id: 'astro-hop',
    type: 'game',
    num: '03',
    side: 'right',
    title: 'Astro Hop Home',
    url: './games/astro-hop/index.html',
    thumb: './media/thumb-astro-hop.jpg',
    worldPos: [0, -29],
    labelY: 11.4,
    camPos: [14, 18.5, -11],
    camLook: [-1.5, 7.6, -29],
    label: { en: 'Astro Hop Home', fr: 'Astro Hop Home' },
    badge: { en: 'Mathematics · Ages 7–11', fr: 'Mathématiques · 7–11 ans' },
    pitch: {
      en: '<strong>Numbers, lifted off the page.</strong> Leap across twilight worlds to turn fractions, decimals, and percentages into instinct.',
      fr: '<strong>Les nombres prennent vie.</strong> Sautez de monde en monde pour transformer fractions, décimaux et pourcentages en réflexe.'
    },
    foot: {
      en: 'Built-in Teacher Settings · IB PYP · UK KS2 · Swiss PER',
      fr: 'Réglages enseignant intégrés · IB PYP · UK KS2 · PER'
    },
  },
  {
    id: 'cell-voyager',
    type: 'game',
    num: '04',
    side: 'left',
    title: 'Cell Voyager',
    url: './games/cell-voyager/index.html',
    thumb: './media/thumb-cell-voyager.jpg',
    worldPos: [28, -14],
    labelY: 9.8,
    camPos: [13, 16, 4],
    camLook: [26, 6.4, -14],
    label: { en: 'Cell Voyager', fr: 'Cell Voyager' },
    badge: { en: 'Biology · Ages 11–14', fr: 'Biologie · 11–14 ans' },
    pitch: {
      en: '<strong>Shrink down to ten microns.</strong> Pilot a nanobot inside living cells and discover how life builds itself from the inside out.',
      fr: '<strong>Plongez à dix microns.</strong> Pilotez un nanobot au cœur des cellules vivantes et découvrez comment la vie s’organise.'
    },
    foot: {
      en: 'Medically vetted accuracy · IB MYP · UK KS3 · Swiss PER',
      fr: 'Rigueur scientifique médicale · IB MYP · UK KS3 · PER'
    },
  },
  {
    id: 'beaker-rush',
    type: 'game',
    num: '05',
    side: 'right',
    title: 'Beaker Rush',
    url: './games/beaker-rush/index.html',
    thumb: './media/thumb-beaker-rush.jpg',
    worldPos: [26, 15],
    labelY: 9.2,
    camPos: [13, 15.5, 32],
    camLook: [23.5, 6.2, 15],
    label: { en: 'Beaker Rush', fr: 'Beaker Rush' },
    badge: { en: 'Chemistry · Ages 11–16', fr: 'Chimie · 11–16 ans' },
    pitch: {
      en: '<strong>Chemistry, served warm.</strong> Balance equations, test pH, and master molecular bonds in a lantern-lit Swiss village.',
      fr: '<strong>La chimie, vivante et tactile.</strong> Équilibrez des équations, testez le pH et maîtrisez les liaisons dans un village alpin.'
    },
    foot: {
      en: 'Core & Extended levels · IB MYP · IGCSE',
      fr: 'Niveaux Core & Extended · IB MYP · IGCSE'
    },
  },
  {
    id: 'basecamp',
    type: 'basecamp',
    num: '06',
    side: 'left',
    worldPos: [0, 28],
    labelY: 5.8,
    camPos: [-14, 16, 46],
    camLook: [1.5, 6.2, 28],
    label: { en: 'Vision & Us', fr: 'Vision & Nous' },
  },
];

const I18N = {
  en: {
    top_brief: '1-Page Brief ↗',
    hero_title: "This is Léman PlayLab's<br />portfolio<span class=\"accent-dot\">.</span>",
    hero_tagline: 'Hard subjects, built to play.',
    tour_hint: 'Scroll or click a peak',
    dock_map: 'Alpine Map',
    dock_explore: 'Free Fly',
    dock_reel: '64s Reel',
    dock_contact: 'Vision & Us',
    map_banner: 'ALPINE MAP · CLICK ANY PEAK TO FLY THERE',
    explore_banner: 'FREE FLY · DRAG TO ORBIT · SCROLL TO ZOOM · CLICK ANY PEAK',
    adapt_lbl: 'Adapted for your school',
    play_live: 'Play Live →',
    next_peak: 'Next →',
    m_restart: 'Restart ↻',
    m_tab: 'New Tab ↗',
    m_close: 'Back to Alps (Esc)',
    reel_bar: 'LIVE GAMEPLAY REEL · 64 SEC · LINGUATOWN & CIRCUIT CHAOS',
    voice_boot: 'STARTING VOICE BRAIN...',
    voice_on: 'VOICE BRAIN ONLINE',
    base_kicker: 'BASECAMP GENEVA',
    base_title: 'About Us',
    base_teaser: 'Built in Geneva by João & Thea, National Winners at NASA Space Apps Challenge 2026 (Switzerland).',
    step_inside: 'Step inside · About Us →',
    sheet_bar: 'BASECAMP GENEVA · ABOUT US & VISION',
    sheet_h2: 'The games we wished we had as kids<span class="dot">.</span>',
    sheet_p1: 'Times are changing fast. AI is reshaping how we work and learn, kids have endless information at their fingertips, and school systems need to evolve with it. We see a real opportunity to contribute to how future generations learn.',
    sheet_p2: 'We partner with Geneva and Vaud private and international schools to adapt these lightweight browser prototypes directly to your syllabus, without ever oversimplifying the real science or language. Your school shares one link with zero student accounts, and we host, update, and maintain everything.',
    sheet_motto: '“We are building the games we would have loved to have had as kids to study.”',
    sheet_award_t: 'NASA Space Apps Challenge 2026 · National Winners (Switzerland)',
    sheet_award_s: 'ORIGIN · 2026',
    sheet_who: 'THE FOUNDERS',
    joao_role: 'TECH & GAME DESIGN',
    joao_bio: 'Background in Data Science and Business Analytics with corporate experience at Toyota and Bobst. Lived across Lisbon, Rome, Brussels, and Switzerland, with 35+ countries visited. Leads software engineering, game mechanics, and visual direction.',
    thea_role: 'MEDICINE & BIOTECH',
    thea_bio: 'Final-year medical student pivoting from clinical medicine into biotech (currently in a biotech internship). Grounds scientific accuracy across life-science modules and ensures gamification stays healthy and constructive for kids.',
    sheet_where: 'HOW WE WORK WITH SCHOOLS',
    p1_t: 'Custom to your syllabus',
    p1_d: 'Every prototype adapts to your IB, Swiss PER, UK, Cambridge, or IGCSE units in English and French.',
    p2_t: 'Zero logins, any device',
    p2_d: 'Lightweight HTML5 runs on iPads and laptops with zero student data collected (Swiss nFADP / GDPR).',
    p3_t: 'Maintained by us',
    p3_d: 'Zero IT overhead for your school. We handle hosting, updates, and optional native iPad packaging.',
    cta_h: 'Want to test a prototype with one class?',
    cta_s: '15 minutes on campus with an iPad, or a quick call.',
    cta_email: 'Email for 15-Min Demo',
    copy: 'Copy',
    copied: 'Copied ✓',
  },
  fr: {
    top_brief: 'Fiche 1 Page ↗',
    hero_title: 'Voici le portfolio de<br />Léman PlayLab<span class="accent-dot">.</span>',
    hero_tagline: 'Les cours exigeants, pensés pour jouer.',
    tour_hint: 'Scrollez ou cliquez un sommet',
    dock_map: 'Carte Alpine',
    dock_explore: 'Vol Libre',
    dock_reel: 'Vidéo 64s',
    dock_contact: 'Vision & Nous',
    map_banner: 'CARTE ALPINE · CLIQUEZ UN SOMMET POUR Y VOLER',
    explore_banner: 'VOL LIBRE · GLISSER POUR TOURNER · ZOOM MOLETTE · CLIQUER UN SOMMET',
    adapt_lbl: 'Adaptable à votre école',
    play_live: 'Jouer en direct →',
    next_peak: 'Suivant →',
    m_restart: 'Relancer ↻',
    m_tab: 'Nouvel onglet ↗',
    m_close: 'Retour aux Alpes (Esc)',
    reel_bar: 'DÉMO GAMEPLAY · 64 SEC · LINGUATOWN & CIRCUIT CHAOS',
    voice_boot: 'DÉMARRAGE DU SERVEUR VOCAL...',
    voice_on: 'SERVEUR VOCAL ACTIF',
    base_kicker: 'CAMP DE BASE GENÈVE',
    base_title: 'À propos',
    base_teaser: 'Créé à Genève par João & Thea, Lauréats Nationaux du NASA Space Apps Challenge 2026 (Suisse).',
    step_inside: 'Entrer · À propos →',
    sheet_bar: 'CAMP DE BASE GENÈVE · À PROPOS & VISION',
    sheet_h2: 'Les jeux que nous aurions voulu avoir enfants<span class="dot">.</span>',
    sheet_p1: 'Les temps changent vite. L’IA transforme notre façon de travailler et d’apprendre, les enfants ont un accès infini à l’information, et les écoles doivent y être préparées. Nous voyons une vraie opportunité de contribuer à l’éducation des générations futures.',
    sheet_p2: 'Nous collaborons avec les écoles privées et internationales de Genève et Vaud pour adapter ces prototypes web légers à votre programme, sans jamais simplifier la vraie rigueur scientifique ou linguistique. Un simple lien sans compte élève, entièrement hébergé et maintenu par nos soins.',
    sheet_motto: '« Nous créons les jeux que nous aurions adoré avoir enfants pour étudier. »',
    sheet_award_t: 'NASA Space Apps Challenge 2026 · Lauréats Nationaux (Suisse)',
    sheet_award_s: 'ORIGINE · 2026',
    sheet_who: 'LES FONDATEURS',
    joao_role: 'TECH & GAME DESIGN',
    joao_bio: 'Issu de la Data Science et du Business Analytics (Toyota, Bobst). A vécu à Lisbonne, Rome, Bruxelles et en Suisse, avec plus de 35 pays visités. Dirige l’architecture technique, les mécaniques de jeu et la direction visuelle.',
    thea_role: 'MÉDECINE & BIOTECH',
    thea_bio: 'Étudiante en dernière année de médecine en transition vers la biotech (actuellement en stage biotech). Garantit la rigueur scientifique des modules de biologie et veille à une gamification saine pour les élèves.',
    sheet_where: 'NOTRE FONCTIONNEMENT AVEC LES ÉCOLES',
    p1_t: 'Adapté à votre programme',
    p1_d: 'Chaque prototype s’ajuste à vos unités IB, PER suisse, UK, Cambridge ou IGCSE en français et anglais.',
    p2_t: 'Zéro compte, tout appareil',
    p2_d: 'HTML5 léger sur iPad et ordinateur sans collecte de données élèves (conformité nLPD / RGPD).',
    p3_t: 'Maintenu par nous',
    p3_d: 'Zéro charge IT pour votre école. Nous gérons hébergement, mises à jour et apps iPad si souhaité.',
    cta_h: 'Envie de tester un prototype avec une classe ?',
    cta_s: '15 minutes sur votre campus avec un iPad, ou un bref appel.',
    cta_email: 'Écrire pour une démo (15 min)',
    copy: 'Copier',
    copied: 'Copié ✓',
  },
};

let lang = 'en';
let currentStop = 0;
let currentMode = 'tour'; // 'tour' | 'map' | 'explore'
let isNight = false;
let world = null;
let pinEls = [];
let activeGameStop = null;
let brainOnline = false;
let wheelLock = 0;

function isLocalHost() {
  return /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
}

const LOCAL_BRIDGE = 'http://127.0.0.1:8090';

async function ensureLinguaBrain() {
  const apiBase = isLocalHost() ? '' : LOCAL_BRIDGE;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), isLocalHost() ? 16000 : 1800);
  try {
    const res = await fetch(`${apiBase}/api/linguatown/start`, { method: 'POST', signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return false;
    const data = await res.json();
    brainOnline = Boolean(data && data.running);
    return brainOnline;
  } catch {
    clearTimeout(timer);
    return false;
  }
}

function stopLinguaBrain() {
  const apiBase = isLocalHost() ? '' : LOCAL_BRIDGE;
  brainOnline = false;
  fetch(`${apiBase}/api/linguatown/stop`, { method: 'POST', keepalive: true }).catch(() => {});
}

function buildPins() {
  const layer = document.getElementById('pinLayer');
  layer.innerHTML = '';
  pinEls = [];
  for (let i = 1; i < STOPS.length; i++) {
    const s = STOPS[i];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'm-pin';
    btn.textContent = s.label[lang];
    btn.addEventListener('click', () => {
      if (currentMode !== 'tour') setViewMode('tour');
      goToStop(i);
    });
    layer.appendChild(btn);
    pinEls.push({ idx: i, el: btn });
  }
}

function buildTicks() {
  const rail = document.getElementById('tickRail');
  rail.innerHTML = '';
  STOPS.forEach((s, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tick${i === currentStop ? ' active' : ''}`;
    btn.setAttribute('aria-label', s.label[lang]);
    btn.innerHTML = `<span class="tick-label">${s.label[lang]}</span><span class="tick-bar"></span>`;
    btn.addEventListener('click', () => {
      if (currentMode !== 'tour') setViewMode('tour');
      goToStop(i);
    });
    rail.appendChild(btn);
  });
}

function renderCard() {
  const slot = document.getElementById('cardSlot');
  const s = STOPS[currentStop];
  const t = I18N[lang];

  if (currentMode !== 'tour' || !s || s.type === 'overview') {
    slot.classList.add('hidden-card');
    return;
  }

  slot.classList.remove('left', 'right', 'hidden-card');
  slot.classList.add(s.side || 'left');

  if (s.type === 'game') {
    slot.innerHTML = `
      <article class="story-card">
        <div class="card-media" id="cardMediaLaunch" role="button" tabindex="0">
          <img src="${s.thumb}" alt="${s.title}" />
          <span class="card-play-overlay" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </span>
        </div>
        <div class="card-body">
          <span class="card-eyebrow">${s.badge[lang]}</span>
          <h2 class="card-title">${s.title}</h2>
          <p class="card-pitch">${s.pitch[lang]}</p>
          <div class="card-foot-note">${s.foot[lang]}</div>
          <div class="card-actions">
            <button type="button" class="action-btn primary" id="cardPlayBtn">${t.play_live}</button>
            <button type="button" class="action-btn secondary" id="cardNextBtn">${t.next_peak}</button>
          </div>
        </div>
      </article>
    `;
    document.getElementById('cardPlayBtn').addEventListener('click', () => openGameModal(s));
    document.getElementById('cardMediaLaunch').addEventListener('click', () => openGameModal(s));
    document.getElementById('cardNextBtn').addEventListener('click', () => goToStop((currentStop + 1) % STOPS.length));
    return;
  }

  // Basecamp Geneva compact mountain card (Apple-clean style, opens full About Us page)
  slot.innerHTML = `
    <article class="story-card">
      <div class="card-media" id="basePhotoLaunch" role="button" tabindex="0">
        <img src="${SITE_CONFIG.teamPhoto}" alt="João and Thea in the Swiss Alps" style="object-position: center 22%;" />
      </div>
      <div class="card-body">
        <span class="card-eyebrow">${t.base_kicker}</span>
        <h2 class="card-title">${t.base_title}</h2>
        <p class="card-pitch">${t.base_teaser}</p>
        <div class="card-actions">
          <button type="button" class="action-btn primary" id="openBasecampBtn">${t.step_inside}</button>
        </div>
      </div>
    </article>
  `;

  document.getElementById('openBasecampBtn').addEventListener('click', openBasecampModal);
  document.getElementById('basePhotoLaunch').addEventListener('click', openBasecampModal);
}

function renderBasecampModal() {
  const t = I18N[lang];
  const mailHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('Léman PlayLab: 15-min School Demo')}`;
  const sheet = document.getElementById('basecampSheet');

  sheet.innerHTML = `
    <div class="sheet-bar">
      <span class="sheet-kicker">${t.sheet_bar}</span>
      <button type="button" class="sheet-close" id="basecampClose">${t.m_close}</button>
    </div>
    <div class="sheet-body">
      <div class="sheet-hero">
        <div class="sheet-photo">
          <img src="${SITE_CONFIG.teamPhoto}" alt="João and Thea in the Swiss Alps" />
        </div>
        <div class="sheet-intro">
          <h2>${t.sheet_h2}</h2>
          <p>${t.sheet_p1}</p>
          <blockquote class="sheet-motto">${t.sheet_motto}</blockquote>
          <p>${t.sheet_p2}</p>
          <div class="sheet-award">
            <strong>${t.sheet_award_t}</strong>
            <span>${t.sheet_award_s}</span>
          </div>
        </div>
      </div>

      <div>
        <div class="sheet-section-lbl">${t.sheet_who}</div>
        <div class="sheet-founders">
          <article class="sheet-person">
            <div class="sheet-person-head">
              <h3>João</h3>
              <span class="role">${t.joao_role}</span>
            </div>
            <p>${t.joao_bio}</p>
          </article>
          <article class="sheet-person">
            <div class="sheet-person-head">
              <h3>Thea</h3>
              <span class="role">${t.thea_role}</span>
            </div>
            <p>${t.thea_bio}</p>
          </article>
        </div>
      </div>

      <div>
        <div class="sheet-section-lbl">${t.sheet_where}</div>
        <div class="sheet-pillars">
          <div class="sheet-pillar"><strong>${t.p1_t}</strong><span>${t.p1_d}</span></div>
          <div class="sheet-pillar"><strong>${t.p2_t}</strong><span>${t.p2_d}</span></div>
          <div class="sheet-pillar"><strong>${t.p3_t}</strong><span>${t.p3_d}</span></div>
        </div>
      </div>

      <div class="sheet-cta">
        <div class="sheet-cta-copy">
          <strong>${t.cta_h}</strong>
          <span>${t.cta_s}</span>
        </div>
        <div class="sheet-cta-btns">
          <a class="action-btn primary" style="flex: 0 0 auto; padding: 0 18px;" href="${mailHref}">${t.cta_email}</a>
          <button type="button" class="action-btn secondary" id="sheetCopy">${t.copy}</button>
          <a class="action-btn secondary" href="${SITE_CONFIG.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>
          <a class="action-btn secondary" href="./pilot-sheet.html" target="_blank" rel="noopener">${t.top_brief}</a>
        </div>
      </div>
    </div>
  `;

  document.getElementById('basecampClose').addEventListener('click', closeBasecampModal);
  document.getElementById('sheetCopy').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SITE_CONFIG.email).then(() => {
        btn.textContent = I18N[lang].copied;
        setTimeout(() => { btn.textContent = I18N[lang].copy; }, 1600);
      });
    }
  });
}

function openBasecampModal() {
  renderBasecampModal();
  const modal = document.getElementById('basecampModal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeBasecampModal() {
  const modal = document.getElementById('basecampModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function goToStop(idx) {
  currentStop = (idx + STOPS.length) % STOPS.length;
  world.goToStop(currentStop);

  const hero = document.getElementById('heroOverlay');
  hero.classList.toggle('away', currentStop !== 0 || currentMode !== 'tour');

  pinEls.forEach((p) => {
    p.el.classList.toggle('active', p.idx === currentStop && currentMode === 'tour');
    p.el.classList.toggle('dim', currentMode === 'tour' && currentStop !== 0 && p.idx !== currentStop);
  });

  document.querySelectorAll('.tick').forEach((el, i) => {
    el.classList.toggle('active', i === currentStop);
  });

  renderCard();
}

function setViewMode(nextMode) {
  currentMode = currentMode === nextMode && nextMode !== 'tour' ? 'tour' : nextMode;
  world.setMode(currentMode);

  const canvas = document.getElementById('worldCanvas');
  canvas.classList.toggle('explore-cursor', currentMode === 'explore');

  document.getElementById('btnMap').classList.toggle('active', currentMode === 'map');
  document.getElementById('btnExplore').classList.toggle('active', currentMode === 'explore');

  const banner = document.getElementById('modeBanner');
  if (currentMode === 'map') {
    banner.textContent = I18N[lang].map_banner;
    banner.hidden = false;
  } else if (currentMode === 'explore') {
    banner.textContent = I18N[lang].explore_banner;
    banner.hidden = false;
  } else {
    banner.hidden = true;
  }

  document.getElementById('heroOverlay').classList.toggle('away', currentStop !== 0 || currentMode !== 'tour');
  pinEls.forEach((p) => {
    p.el.classList.toggle('dim', currentMode === 'tour' && currentStop !== 0 && p.idx !== currentStop);
  });
  renderCard();
}

async function openGameModal(stop) {
  activeGameStop = stop;
  const modal = document.getElementById('gameModal');
  const titleEl = document.getElementById('gmTitle');
  const dot = document.getElementById('gmDot');
  const frame = document.getElementById('gmFrame');
  document.getElementById('gmNewTab').href = stop.url;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');

  let launchUrl = stop.url;
  if (stop.id === 'linguatown') {
    dot.classList.remove('live');
    titleEl.textContent = `${stop.title} · ${I18N[lang].voice_boot}`;
    await ensureLinguaBrain();
    if (!activeGameStop || activeGameStop.id !== 'linguatown') return;
    if (brainOnline) {
      dot.classList.add('live');
      titleEl.textContent = `${stop.title} · ${I18N[lang].voice_on}`;
      launchUrl = `${stop.url}?brain=${encodeURIComponent('ws://127.0.0.1:8765')}`;
    } else {
      dot.classList.add('live');
      titleEl.textContent = stop.title;
    }
  } else {
    dot.classList.add('live');
    titleEl.textContent = stop.title;
  }

  document.getElementById('gmNewTab').href = launchUrl;
  frame.src = launchUrl;
}

function closeGameModal() {
  const wasLingua = activeGameStop && activeGameStop.id === 'linguatown';
  activeGameStop = null;
  const modal = document.getElementById('gameModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.getElementById('gmFrame').src = 'about:blank';
  if (wasLingua) stopLinguaBrain();
}

function openReelModal() {
  const modal = document.getElementById('reelModal');
  const vid = document.getElementById('reelVideo');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  vid.play().catch(() => {});
}

function closeReelModal() {
  const modal = document.getElementById('reelModal');
  const vid = document.getElementById('reelVideo');
  vid.pause();
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function applyLanguage(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];

  document.getElementById('heroTitle').innerHTML = dict.hero_title;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    if (dict[k] !== undefined) el.innerHTML = dict[k];
  });
  document.querySelectorAll('.lang-pill button').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  if (currentMode === 'map') document.getElementById('modeBanner').textContent = dict.map_banner;
  if (currentMode === 'explore') document.getElementById('modeBanner').textContent = dict.explore_banner;

  buildPins();
  buildTicks();
  renderCard();
  if (document.getElementById('basecampModal').classList.contains('open')) {
    renderBasecampModal();
  }
}

function init() {
  world = window.createAlpineWorld(document.getElementById('worldCanvas'), STOPS, {
    onProjectLabels(projected) {
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const item = pinEls[i];
        if (!item) continue;
        if (!p.visible) {
          item.el.style.display = 'none';
        } else {
          item.el.style.display = 'inline-flex';
          item.el.style.left = `${p.x.toFixed(1)}px`;
          item.el.style.top = `${p.y.toFixed(1)}px`;
        }
      }
    },
  });

  // Top & dock wiring
  document.getElementById('homeBtn').addEventListener('click', () => {
    setViewMode('tour');
    goToStop(0);
  });
  document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentMode !== 'tour') setViewMode('tour');
    goToStop(currentStop - 1);
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    if (currentMode !== 'tour') setViewMode('tour');
    goToStop(currentStop + 1);
  });
  document.getElementById('btnMap').addEventListener('click', () => setViewMode('map'));
  document.getElementById('btnExplore').addEventListener('click', () => setViewMode('explore'));
  document.getElementById('btnReel').addEventListener('click', openReelModal);
  document.getElementById('btnContactJump').addEventListener('click', () => {
    if (currentMode !== 'tour') setViewMode('tour');
    goToStop(STOPS.length - 1);
    openBasecampModal();
  });
  document.getElementById('basecampModal').addEventListener('click', (e) => {
    if (e.target.id === 'basecampModal') closeBasecampModal();
  });

  // Day / Alpine Twilight toggle
  const nightBtn = document.getElementById('nightBtn');
  const nightSvg = document.getElementById('nightSvg');
  nightBtn.addEventListener('click', () => {
    isNight = !isNight;
    document.documentElement.setAttribute('data-night', String(isNight));
    world.setNight(isNight);
    nightSvg.innerHTML = isNight
      ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
      : '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
  });

  // Language toggle
  document.querySelectorAll('.lang-pill button').forEach((b) => {
    b.addEventListener('click', () => applyLanguage(b.dataset.lang));
  });

  // Modals
  document.getElementById('gmClose').addEventListener('click', closeGameModal);
  document.getElementById('gmRestart').addEventListener('click', () => {
    if (activeGameStop) document.getElementById('gmFrame').src = activeGameStop.url;
  });
  document.getElementById('gmNewTab').addEventListener('click', () => {
    if (activeGameStop && activeGameStop.id === 'linguatown') ensureLinguaBrain();
  });
  document.getElementById('reelClose').addEventListener('click', closeReelModal);

  // Smooth scroll-to-step mountain tour (ignored inside card scroll, modals, or Free Fly)
  window.addEventListener('wheel', (e) => {
    if (currentMode !== 'tour') return;
    if (activeGameStop || document.getElementById('reelModal').classList.contains('open') || document.getElementById('basecampModal').classList.contains('open')) return;
    if (e.target.closest('.story-card') || e.target.closest('.sheet-wrap')) return;
    const now = Date.now();
    if (now - wheelLock < 520 || Math.abs(e.deltaY) < 18) return;
    wheelLock = now;
    goToStop(currentStop + (e.deltaY > 0 ? 1 : -1));
  }, { passive: true });

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (activeGameStop) closeGameModal();
      else if (document.getElementById('reelModal').classList.contains('open')) closeReelModal();
      else if (document.getElementById('basecampModal').classList.contains('open')) closeBasecampModal();
      else if (currentMode !== 'tour') setViewMode('tour');
      else if (currentStop !== 0) goToStop(0);
      return;
    }
    if (activeGameStop || document.getElementById('reelModal').classList.contains('open') || document.getElementById('basecampModal').classList.contains('open')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      if (currentMode !== 'tour') setViewMode('tour');
      goToStop(currentStop + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      if (currentMode !== 'tour') setViewMode('tour');
      goToStop(currentStop - 1);
    }
  });

  window.addEventListener('pagehide', () => {
    if (brainOnline) stopLinguaBrain();
  });

  applyLanguage('en');
  goToStop(0);
}

document.addEventListener('DOMContentLoaded', init);
