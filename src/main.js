import {
  getCyberArchitectHeroSVG,
  getChibiAnomalySVG,
  getBentoVectorIllustration
} from './components/carbon-vectors.js';

const TARGET_LAUNCH_UTC = Date.UTC(2027, 0, 9, 0, 0, 0);

const FALLBACK_BOOTSTRAP = {
  anomalies: [
    {
      id: 1,
      code: 'ANOMALY 01',
      tag: 'UI OVERLOAD',
      title: 'My product looks busy yet feels hard to navigate',
      summary:
        'Dense telemetry panels, unranked badges, and competing callouts bury the primary action.',
      solution:
        'Rebuild visual hierarchy with alabaster breathing room, chamfered framing, and 3-tier contrast locking.',
      badgeColor: '#2CE5D8'
    },
    {
      id: 2,
      code: 'ANOMALY 02',
      tag: 'VECTOR DRIFT',
      title: 'Our product, web portal, and game HUD feel fractured',
      summary:
        'Ad-hoc gradients and inconsistent geometry erode flagship authority across surfaces.',
      solution:
        'Unify every touchpoint under Neo-Future Vector DNA with 45° chamfers and crisp grid discipline.',
      badgeColor: '#B84DFF'
    },
    {
      id: 3,
      code: 'ANOMALY 03',
      tag: 'CONDUIT FRACTURE',
      title: 'Visitors bounce before experiencing our interactive core',
      summary:
        'Static copy delays value, leaving founders and players disengaged before the first interaction.',
      solution:
        'Engineer diegetic onboarding conduits, fiber-optic progress rails, and live state previews.',
      badgeColor: '#D9B675'
    },
    {
      id: 4,
      code: 'ANOMALY 04',
      tag: 'SYSTEM CORE',
      title: 'Polished Figma concepts degrade during engineering handoff',
      summary:
        'Motion physics, responsive breakpoints, and backend states are left ambiguous at handoff.',
      solution:
        'Ship production ESM primitives, token-driven CSS, and Neon Postgres persistence from day one.',
      badgeColor: '#8EE858'
    }
  ],
  sprintCohorts: [
    {
      id: 'sprint-6',
      code: 'SPRINT #06',
      title: 'Live Q1 2027 Design & Build',
      status: 'OPEN',
      badge: '2 Early Slots Left · Custom',
      startDate: 'January 9, 2027',
      schedule: 'Weekly Sync · UTC+7 / UTC+0',
      slotsLeft: 2,
      totalSlots: 6,
      ctaLabel: 'Book Sprint!',
      isFull: false
    }
  ],
  caseStudies: [],
  conduitStages: [
    {
      roman: 'I',
      title: 'Interface Audit & Vision Lock',
      subtitle: 'Decode brand DNA',
      detail: 'Tear down existing screens and lock the Neo-Future Vector thesis around core user KPIs.'
    },
    {
      roman: 'II',
      title: 'Vector Grid & Token Spec',
      subtitle: 'Lock visual physics',
      detail: 'Establish Light Alabaster & Dark Obsidian contrast ratios and 45-degree chamfer geometry.'
    },
    {
      roman: 'III',
      title: 'Core HUD & Wireframe Build',
      subtitle: 'Prototype spatial flows',
      detail: 'Map primary mission loops and interactive states into clickable structural frames.'
    },
    {
      roman: 'IV',
      title: 'Component Forge & Motion',
      subtitle: 'Engineer live primitives',
      detail: 'Craft chamfered pills, concave HUD cards, and calibrated micro-motion curves in code.'
    },
    {
      roman: 'V',
      title: 'Edge Integration & Telemetry',
      subtitle: 'Wire APIs & state',
      detail: 'Connect live PostgreSQL endpoints, validation, and responsive viewport stress testing.'
    },
    {
      roman: 'VI',
      title: 'Launch Calibration & Handoff',
      subtitle: 'Ship flagship build',
      detail: 'Execute final pixel-precision polish, 60fps audit, and production deployment.'
    }
  ],
  craftMatrix: [],
  faqs: []
};

const state = {
  bootstrap: FALLBACK_BOOTSTRAP,
  health: null,
  heroArtMode: 'vector',
  activeAnomalyIndex: 0,
  activeCaseFilter: 'ALL',
  activeConduitIndex: 0,
  conduitManualLock: false,
  airlockUserToggled: false,
  lastModalTrigger: null,
  bento: {
    safeZoneOverlay: true,
    bezierOverlay: true,
    hudMode: 'chapter-1',
    iconView: 'keyline',
    flowMode: 'conduit',
    ratioSpec: '64px'
  }
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function pad2(num) {
  return String(Math.max(0, Math.floor(num))).padStart(2, '0');
}

function mountSVG(container, svgOutput) {
  if (!container) return;
  if (typeof svgOutput === 'string') {
    container.innerHTML = svgOutput;
  } else if (svgOutput instanceof Node) {
    container.replaceChildren(svgOutput);
  }
}

function scrollToSection(selector, focusSelector = null) {
  const target = document.querySelector(selector);
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (focusSelector) {
    window.setTimeout(() => {
      const focusEl = document.querySelector(focusSelector);
      if (focusEl && typeof focusEl.focus === 'function') {
        focusEl.focus({ preventScroll: true });
      }
    }, 480);
  }
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { Accept: 'application/json' }
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${url}`);
  }
  return response.json();
}

/* ==========================================================================
   1. COUNTDOWN TIMER (Q1 2027 — JAN 9, 2027)
   ========================================================================== */
function initCountdown() {
  const clockEl = document.getElementById('hero-countdown');
  if (!clockEl) return;

  const updateClock = () => {
    const diff = Math.max(0, TARGET_LAUNCH_UTC - Date.now());
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    clockEl.textContent = `${pad2(days)}:${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;
  };

  updateClock();
  window.setInterval(updateClock, 1000);
}

/* ==========================================================================
   2. HERO VECTOR RIG, ART PREVIEW TOGGLE & LAYER INSPECTOR
   ========================================================================== */
function applyHeroLayerState() {
  const stage = document.getElementById('hero-visual-stage');
  const svgMount = document.getElementById('hero-svg-mount');
  if (!stage || !svgMount) return;

  const svg = svgMount.querySelector('svg');
  const fillChecked = Boolean(document.getElementById('toggle-layer-fill')?.checked);
  const holoChecked = Boolean(document.getElementById('toggle-layer-holo')?.checked);
  const orbitChecked = Boolean(document.getElementById('toggle-layer-orbit')?.checked);
  const bezierChecked = Boolean(document.getElementById('toggle-layer-bezier')?.checked);

  // Fill toggle: unchecking engages wireframe mode via Carbon's .wireframe-mode CSS
  stage.classList.toggle('wireframe-mode', !fillChecked);
  stage.dataset.wireframe = String(!fillChecked);
  if (svg) svg.classList.toggle('wireframe-mode', !fillChecked);

  // Holo layer toggle
  const holoLayer = svgMount.querySelector('#svg-layer-holo');
  if (holoLayer) {
    holoLayer.style.display = holoChecked ? '' : 'none';
  }

  // Orbit layer toggle
  const orbitLayer = svgMount.querySelector('#svg-layer-orbit');
  if (orbitLayer) {
    orbitLayer.style.display = orbitChecked ? '' : 'none';
  }

  // Bezier layer toggle
  stage.classList.toggle('show-bezier', bezierChecked);
  stage.dataset.bezier = String(bezierChecked);
  const bezierLayer = svgMount.querySelector('#svg-layer-bezier');
  if (bezierLayer) {
    bezierLayer.style.display = bezierChecked ? 'block' : 'none';
  }
}

function initHeroStage() {
  const svgMount = document.getElementById('hero-svg-mount');
  const conceptImg = document.getElementById('hero-concept-img');
  const toggleBtn = document.getElementById('btn-toggle-art-mode');
  const modeReadout = document.getElementById('hero-mode-readout');

  try {
    mountSVG(svgMount, getCyberArchitectHeroSVG());
  } catch (err) {
    console.error('[Hero] Failed to mount Cyber-Architect SVG:', err);
  }

  applyHeroLayerState();

  ['toggle-layer-fill', 'toggle-layer-holo', 'toggle-layer-orbit', 'toggle-layer-bezier'].forEach(
    (id) => {
      const input = document.getElementById(id);
      if (input) {
        input.addEventListener('change', applyHeroLayerState);
      }
    }
  );

  if (toggleBtn && svgMount && conceptImg) {
    toggleBtn.addEventListener('click', () => {
      state.heroArtMode = state.heroArtMode === 'vector' ? 'concept' : 'vector';
      const isConcept = state.heroArtMode === 'concept';

      svgMount.hidden = isConcept;
      conceptImg.hidden = !isConcept;
      toggleBtn.setAttribute('aria-pressed', String(isConcept));
      toggleBtn.textContent = isConcept ? 'Interactive Vector Rig' : 'Concept Art Preview';

      if (modeReadout) {
        const textSpan = modeReadout.querySelector('span:last-child');
        if (textSpan) {
          textSpan.textContent = isConcept ? 'CONCEPT ART SHEET // 2027' : 'VECTOR SVG RIG // LIVE';
        }
      }
    });
  }
}

/* ==========================================================================
   3. NAVIGATION, CTAS & SCROLL-SPY
   ========================================================================== */
function initNavigation() {
  const navLogo = document.getElementById('nav-logo');
  const navCta = document.getElementById('nav-cta');
  const btnHeroCodex = document.getElementById('btn-hero-codex');
  const btnHeroSprint = document.getElementById('btn-hero-sprint');
  const btnBannerBook = document.getElementById('btn-banner-book');
  const btnFooterCta = document.getElementById('btn-footer-cta');
  const pills = Array.from(document.querySelectorAll('#drone-side-nav .drone-pill'));

  const bindScroll = (el, targetSelector, focusSelector = null) => {
    if (!el) return;
    el.addEventListener('click', (event) => {
      event.preventDefault();
      scrollToSection(targetSelector, focusSelector);
    });
  };

  bindScroll(navLogo, '#hero');
  bindScroll(navCta, '#contact-section', '#input-name');
  bindScroll(btnHeroCodex, '#codex');
  bindScroll(btnHeroSprint, '#projects');
  bindScroll(btnBannerBook, '#contact-section', '#input-name');
  bindScroll(btnFooterCta, '#contact-section', '#input-name');

  pills.forEach((pill) => {
    pill.addEventListener('click', (event) => {
      event.preventDefault();
      const targetId = pill.getAttribute('href');
      if (targetId) scrollToSection(targetId);
      pills.forEach((p) => p.classList.toggle('active', p === pill));
    });
  });

  // Scroll-spy for drone pills across observed sections
  const sectionIds = ['hero', 'codex', 'skillset', 'projects', 'conduit', 'faq'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;
        const activeId = visible.target.id;
        pills.forEach((pill) => {
          pill.classList.toggle('active', pill.dataset.section === activeId);
        });
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.35, 0.6]
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

/* ==========================================================================
   4. ASTRA CODEX & ANOMALY CARD SWITCHER
   ========================================================================== */
function renderCodex() {
  const anomalies = state.bootstrap.anomalies || [];
  if (anomalies.length === 0) return;

  if (state.activeAnomalyIndex >= anomalies.length) {
    state.activeAnomalyIndex = 0;
  }

  const activeIndex = state.activeAnomalyIndex;
  const active = anomalies[activeIndex];

  const tabsMount = document.getElementById('codex-tabs');
  const detailMount = document.getElementById('codex-detail-mount');
  const stackMount = document.getElementById('codex-card-stack');
  const counterEl = document.getElementById('codex-counter');

  if (tabsMount) {
    tabsMount.innerHTML = anomalies
      .map((item, idx) => {
        const isActive = idx === activeIndex;
        return `<button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          class="codex-tab-btn${isActive ? ' active' : ''}"
          data-anomaly-index="${idx}"
        >${escapeHtml(item.code)} · ${escapeHtml(item.tag)}</button>`;
      })
      .join('');

    tabsMount.querySelectorAll('[data-anomaly-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeAnomalyIndex = Number(btn.dataset.anomalyIndex) || 0;
        renderCodex();
      });
    });
  }

  if (detailMount && active) {
    const accent = escapeHtml(active.badgeColor || '#2CE5D8');
    detailMount.style.borderLeftColor = accent;
    detailMount.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.55rem;">
        <span style="font-family:var(--font-mono);font-size:0.74rem;letter-spacing:0.1em;color:${accent};font-weight:600;">
          ${escapeHtml(active.code)} // ${escapeHtml(active.tag)}
        </span>
        <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--silver-beige);">STATUS: DIAGNOSED</span>
      </div>
      <h3 style="margin:0 0 0.55rem;font-family:var(--font-tech);font-size:1.18rem;color:var(--ivory-crisp);">
        "${escapeHtml(active.title)}"
      </h3>
      <p style="margin:0 0 0.85rem;font-size:0.92rem;color:var(--silver-beige);">
        <strong style="color:var(--gold);font-family:var(--font-mono);font-size:0.76rem;">ANOMALY:</strong>
        ${escapeHtml(active.summary)}
      </p>
      <p style="margin:0;font-size:0.92rem;color:var(--ivory-crisp);">
        <strong style="color:${accent};font-family:var(--font-mono);font-size:0.76rem;">VECTOR FIX:</strong>
        ${escapeHtml(active.solution)}
      </p>
    `;
  }

  if (stackMount) {
    stackMount.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:0.85rem;">
        ${anomalies
          .map((item, idx) => {
            const isActive = idx === activeIndex;
            let chibiSvg = '';
            try {
              chibiSvg = getChibiAnomalySVG(idx);
            } catch (err) {
              console.error('[Codex] Failed Chibi SVG:', err);
            }
            return `
              <article
                class="anomaly-card${isActive ? ' active' : ''}"
                data-card-index="${idx}"
                tabindex="0"
                role="button"
                aria-pressed="${isActive}"
                aria-label="Inspect ${escapeHtml(item.code)}: ${escapeHtml(item.tag)}"
                style="padding:0.95rem 0.75rem 0.9rem;"
              >
                <div style="width:100%;max-width:128px;margin:0 auto 0.55rem;">
                  ${chibiSvg}
                </div>
                <span style="font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.08em;color:${escapeHtml(item.badgeColor || '#2CE5D8')};">
                  ${escapeHtml(item.code)}
                </span>
                <strong style="font-family:var(--font-tech);font-size:0.86rem;line-height:1.2;margin-top:0.2rem;">
                  ${escapeHtml(item.tag)}
                </strong>
              </article>
            `;
          })
          .join('')}
      </div>
    `;

    stackMount.querySelectorAll('[data-card-index]').forEach((card) => {
      const selectCard = () => {
        state.activeAnomalyIndex = Number(card.dataset.cardIndex) || 0;
        renderCodex();
      };
      card.addEventListener('click', selectCard);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectCard();
        }
      });
    });
  }

  if (counterEl) {
    counterEl.textContent = `${pad2(activeIndex + 1)} / ${pad2(anomalies.length)}`;
  }
}

function initCodexControls() {
  const prevBtn = document.getElementById('btn-codex-prev');
  const nextBtn = document.getElementById('btn-codex-next');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const len = (state.bootstrap.anomalies || []).length;
      if (!len) return;
      state.activeAnomalyIndex = (state.activeAnomalyIndex - 1 + len) % len;
      renderCodex();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const len = (state.bootstrap.anomalies || []).length;
      if (!len) return;
      state.activeAnomalyIndex = (state.activeAnomalyIndex + 1) % len;
      renderCodex();
    });
  }
}

/* ==========================================================================
   5. SKILLSET 6-CARD DARK BENTO GRID
   ========================================================================== */
function safeIllustration(type) {
  try {
    return getBentoVectorIllustration(type);
  } catch (err) {
    console.error(`[Bento] Failed SVG for ${type}:`, err);
    return '';
  }
}

function renderBentoGrid() {
  const mount = document.getElementById('bento-grid-mount');
  if (!mount) return;

  const { safeZoneOverlay, bezierOverlay, hudMode, iconView, flowMode, ratioSpec } = state.bento;

  const hudBadgeText =
    hudMode === 'chapter-1'
      ? 'CHAPTER I // EXPLORATION HUD · 60 FPS'
      : 'MODE II // COMBAT OVERDRIVE · 120 FPS';

  const ratioNotes = {
    '74px': 'Outer Kinetic Frame: 74px height · Gold flanking brackets',
    '64px': 'Core Button Body: 64px chamfer height · 45° vertex cuts',
    '40px': 'Safe Action Zone: 40px core typography band · φ 1.618'
  };

  mount.innerHTML = `
    <!-- Card 1 (Span 6): Safezone -->
    <article class="bento-card zone-dark">
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.6rem;">
          <span class="telemetry-pill">01 // SPATIAL SAFE-ZONES</span>
          <button type="button" id="btn-bento-safezone" class="bento-toggle-btn${safeZoneOverlay ? ' active' : ''}" aria-pressed="${safeZoneOverlay}" style="border:1px solid rgba(217,182,117,0.35);">
            Safe Zone Overlay: ${safeZoneOverlay ? 'ON' : 'OFF'}
          </button>
        </div>
        <h3 style="margin:0 0 0.35rem;font-family:var(--font-tech);font-size:1.2rem;">Responsive Safe-Zone Telemetry</h3>
        <p style="margin:0;color:var(--z-muted);font-size:0.9rem;">
          Zero-clipping 12-column viewport margins calibrated from 1440px ultrawide HUDs down to 390px mobile viewports.
        </p>
      </div>
      <div class="bento-visual-frame${safeZoneOverlay ? ' safe-zone-active' : ''}">
        ${safeIllustration('safezone')}
        <div class="safe-zone-guides">92% SAFE ZONE // 24PX PAD</div>
      </div>
    </article>

    <!-- Card 2 (Span 4): Cubic Bezier -->
    <article class="bento-card zone-dark">
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.6rem;">
          <span class="telemetry-pill">02 // MOTION PHYSICS</span>
          <button type="button" id="btn-bento-bezier" class="bento-toggle-btn${bezierOverlay ? ' active' : ''}" aria-pressed="${bezierOverlay}" style="border:1px solid rgba(217,182,117,0.35);">
            Bezier Curve: ${bezierOverlay ? 'CUSTOM' : 'LINEAR'}
          </button>
        </div>
        <h3 style="margin:0 0 0.35rem;font-family:var(--font-tech);font-size:1.15rem;">Cubic Bezier Detent Curves</h3>
        <p style="margin:0;color:var(--z-muted);font-size:0.88rem;">
          ${bezierOverlay ? 'cubic-bezier(0.22, 1, 0.36, 1) tactile 180ms cyber ease.' : 'Standard linear easing baseline for side-by-side motion audits.'}
        </p>
      </div>
      <div class="bento-visual-frame" style="${bezierOverlay ? 'border-color: rgba(44,229,216,0.55);' : 'opacity:0.78;filter:saturate(0.4);'}">
        ${safeIllustration('bezier')}
      </div>
    </article>

    <!-- Card 3 (Span 4): HUD Components Switcher -->
    <article class="bento-card zone-dark">
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.6rem;">
          <span class="telemetry-pill">03 // DIEGETIC HUD</span>
          <div class="bento-toggle-group" role="group" aria-label="HUD Chapter Switcher">
            <button type="button" id="btn-bento-hud-i" class="bento-toggle-btn${hudMode === 'chapter-1' ? ' active' : ''}" data-hud-mode="chapter-1">Chapter I</button>
            <button type="button" id="btn-bento-hud-ii" class="bento-toggle-btn${hudMode === 'mode-2' ? ' active' : ''}" data-hud-mode="mode-2">Mode II</button>
          </div>
        </div>
        <h3 style="margin:0 0 0.35rem;font-family:var(--font-tech);font-size:1.15rem;">Atomic HUD Component Kit</h3>
        <p style="margin:0;color:var(--cyan);font-family:var(--font-mono);font-size:0.76rem;">
          ${hudBadgeText}
        </p>
      </div>
      <div class="bento-visual-frame">
        ${safeIllustration('hud-components')}
      </div>
    </article>

    <!-- Card 4 (Span 4): Optical Icon Grid -->
    <article class="bento-card zone-dark">
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.6rem;">
          <span class="telemetry-pill">04 // VECTOR CRAFT</span>
          <div class="bento-toggle-group" role="group" aria-label="Icon Grid Mode">
            <button type="button" class="bento-toggle-btn${iconView === 'keyline' ? ' active' : ''}" data-icon-view="keyline">Keyline</button>
            <button type="button" class="bento-toggle-btn${iconView === 'optical' ? ' active' : ''}" data-icon-view="optical">2px Stroke</button>
          </div>
        </div>
        <h3 style="margin:0 0 0.35rem;font-family:var(--font-tech);font-size:1.15rem;">24&times;24 Optical Icon Matrix</h3>
        <p style="margin:0;color:var(--z-muted);font-size:0.88rem;">
          ${iconView === 'keyline' ? 'Orthogonal diagonals & 8×8 sub-pixel keyline alignment.' : 'Crisp 2px geometric strokes tuned for Retina & 4K HUDs.'}
        </p>
      </div>
      <div class="bento-visual-frame">
        ${safeIllustration('icon-grid')}
      </div>
    </article>

    <!-- Card 5 (Span 4): UX State Machine -->
    <article class="bento-card zone-dark">
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.6rem;">
          <span class="telemetry-pill">05 // UX CONDUITS</span>
          <div class="bento-toggle-group" role="group" aria-label="UX Flow Mode">
            <button type="button" class="bento-toggle-btn${flowMode === 'conduit' ? ' active' : ''}" data-flow-mode="conduit">Flow</button>
            <button type="button" class="bento-toggle-btn${flowMode === 'guard' ? ' active' : ''}" data-flow-mode="guard">Guard</button>
          </div>
        </div>
        <h3 style="margin:0 0 0.35rem;font-family:var(--font-tech);font-size:1.15rem;">Zero-Dead-End State Flows</h3>
        <p style="margin:0;color:var(--z-muted);font-size:0.88rem;">
          ${flowMode === 'conduit' ? '14ms transition cadence linking Entry → Auth → Synthesis → Deploy.' : 'Deterministic validation & Neon ticket recovery on every edge branch.'}
        </p>
      </div>
      <div class="bento-visual-frame">
        ${safeIllustration('ux-flow')}
      </div>
    </article>

    <!-- Card 6 (Span 6): Golden Ratio Button Spec -->
    <article class="bento-card zone-dark">
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.6rem;">
          <span class="telemetry-pill">06 // &phi; 1.618 GEOMETRY</span>
          <div class="bento-toggle-group" role="group" aria-label="Button Ratio Inspector">
            <button type="button" class="bento-toggle-btn${ratioSpec === '74px' ? ' active' : ''}" data-ratio-spec="74px">74px Frame</button>
            <button type="button" class="bento-toggle-btn${ratioSpec === '64px' ? ' active' : ''}" data-ratio-spec="64px">64px Core</button>
            <button type="button" class="bento-toggle-btn${ratioSpec === '40px' ? ' active' : ''}" data-ratio-spec="40px">40px Safe</button>
          </div>
        </div>
        <h3 style="margin:0 0 0.35rem;font-family:var(--font-tech);font-size:1.2rem;">Golden Ratio Chamfered Primitives</h3>
        <p style="margin:0;color:var(--gold);font-family:var(--font-mono);font-size:0.8rem;">
          ${ratioNotes[ratioSpec]}
        </p>
      </div>
      <div class="bento-visual-frame">
        ${safeIllustration('golden-ratio-button')}
      </div>
    </article>
  `;

  document.getElementById('btn-bento-safezone')?.addEventListener('click', () => {
    state.bento.safeZoneOverlay = !state.bento.safeZoneOverlay;
    renderBentoGrid();
  });

  document.getElementById('btn-bento-bezier')?.addEventListener('click', () => {
    state.bento.bezierOverlay = !state.bento.bezierOverlay;
    renderBentoGrid();
  });

  mount.querySelectorAll('[data-hud-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bento.hudMode = btn.dataset.hudMode;
      renderBentoGrid();
    });
  });

  mount.querySelectorAll('[data-icon-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bento.iconView = btn.dataset.iconView;
      renderBentoGrid();
    });
  });

  mount.querySelectorAll('[data-flow-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bento.flowMode = btn.dataset.flowMode;
      renderBentoGrid();
    });
  });

  mount.querySelectorAll('[data-ratio-spec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bento.ratioSpec = btn.dataset.ratioSpec;
      renderBentoGrid();
    });
  });
}

/* ==========================================================================
   6. SPRINT COHORTS & FLAGSHIP CASE STUDIES + MODAL
   ========================================================================== */
function renderCohorts() {
  const mount = document.getElementById('cohort-grid-mount');
  if (!mount) return;
  const cohorts = state.bootstrap.sprintCohorts || [];

  mount.innerHTML = cohorts
    .map((cohort) => {
      const isFull = Boolean(cohort.isFull);
      const progressPct = cohort.totalSlots
        ? Math.round(((cohort.totalSlots - cohort.slotsLeft) / cohort.totalSlots) * 100)
        : 100;

      return `
        <article class="cohort-card" style="${isFull ? 'opacity:0.85;border-top-color:var(--taupe);' : 'border-top-color:var(--cyan-deep);'}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
            <span style="font-family:var(--font-mono);font-size:0.74rem;letter-spacing:0.1em;font-weight:600;color:${isFull ? 'var(--z-muted)' : 'var(--cyan-deep)'};">
              ${escapeHtml(cohort.code)} // ${escapeHtml(cohort.status)}
            </span>
            <span class="chamfer-pill-badge" style="font-size:0.68rem;">${escapeHtml(cohort.badge)}</span>
          </div>

          <h3 style="margin:0;font-family:var(--font-tech);font-size:1.3rem;">${escapeHtml(cohort.title)}</h3>

          <div style="display:flex;flex-direction:column;gap:0.3rem;font-family:var(--font-mono);font-size:0.78rem;color:var(--z-muted);">
            <div>KICKOFF: <strong style="color:var(--z-ink);">${escapeHtml(cohort.startDate)}</strong></div>
            <div>CADENCE: ${escapeHtml(cohort.schedule)}</div>
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.72rem;margin-bottom:0.35rem;">
              <span>ALLOCATION</span>
              <span>${isFull ? 'CAPACITY FULL' : `${cohort.slotsLeft} / ${cohort.totalSlots} SLOTS LEFT`}</span>
            </div>
            <div style="height:6px;background:rgba(110,101,89,0.18);overflow:hidden;">
              <div style="height:100%;width:${progressPct}%;background:${isFull ? 'var(--taupe)' : 'linear-gradient(90deg, var(--gold), var(--cyan-deep))'};"></div>
            </div>
          </div>

          <div style="margin-top:auto;padding-top:0.5rem;">
            ${
              isFull
                ? `<button type="button" class="chamfer-btn chamfer-btn-secondary" disabled style="opacity:0.6;cursor:not-allowed;">${escapeHtml(cohort.ctaLabel)}</button>`
                : `<button type="button" class="chamfer-btn chamfer-btn-primary" data-book-cohort="${escapeHtml(cohort.code)}">${escapeHtml(cohort.ctaLabel)}</button>`
            }
          </div>
        </article>
      `;
    })
    .join('');

  mount.querySelectorAll('[data-book-cohort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const timelineEl = document.getElementById('input-timeline');
      const projectTypeEl = document.getElementById('input-project-type');
      if (timelineEl) timelineEl.value = 'Q1 2027 (Jan 9 Sprint #06)';
      if (projectTypeEl) projectTypeEl.value = 'Custom Sprint';
      scrollToSection('#contact-section', '#input-name');
    });
  });
}

function openCaseModal(project, triggerEl = null) {
  const backdrop = document.getElementById('case-modal-backdrop');
  const content = document.getElementById('case-modal-content');
  const closeBtn = document.getElementById('btn-close-modal');
  if (!backdrop || !content || !project) return;

  state.lastModalTrigger = triggerEl || document.activeElement;

  const stackBadges = (project.stack || [])
    .map((tech) => `<span class="chamfer-pill-badge" style="color:var(--ivory-crisp);">${escapeHtml(tech)}</span>`)
    .join('');

  const deliverablesList = (project.deliverables || [])
    .map(
      (item) => `
      <li style="display:flex;align-items:flex-start;gap:0.55rem;margin-bottom:0.45rem;">
        <span style="color:var(--cyan);font-family:var(--font-mono);">&diamond;</span>
        <span>${escapeHtml(item)}</span>
      </li>`
    )
    .join('');

  content.innerHTML = `
    <div style="padding-right:2.5rem;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.65rem;margin-bottom:0.75rem;">
        <span class="telemetry-pill">${escapeHtml(project.code)} // ${escapeHtml(project.category)}</span>
        <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--lime);">${escapeHtml(project.impactMetric)}</span>
      </div>
      <h2 id="case-modal-title" style="margin:0 0 0.75rem;font-family:var(--font-tech);font-size:clamp(1.5rem,3vw,2.1rem);line-height:1.15;color:var(--ivory-crisp);">
        ${escapeHtml(project.title)}
      </h2>
      <p style="margin:0 0 1.25rem;color:var(--silver-beige);">${escapeHtml(project.summary)}</p>
    </div>

    <div style="padding:1.1rem 1.25rem;background:rgba(18,20,28,0.85);border:1px solid rgba(44,229,216,0.28);margin-bottom:1.25rem;">
      <div style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.1em;color:var(--gold);margin-bottom:0.4rem;">
        SYSTEM ARCHITECTURE
      </div>
      <p style="margin:0;color:var(--ivory-crisp);font-size:0.94rem;">${escapeHtml(project.architecture)}</p>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:1.25rem;margin-bottom:1.5rem;">
      <div>
        <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--cyan);letter-spacing:0.08em;margin-bottom:0.6rem;">
          SHIPPED DELIVERABLES
        </div>
        <ul style="list-style:none;padding:0;margin:0;color:var(--silver-beige);font-size:0.92rem;">
          ${deliverablesList}
        </ul>
      </div>

      <div>
        <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--gold);letter-spacing:0.08em;margin-bottom:0.6rem;">
          PRODUCTION STACK
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
          ${stackBadges}
        </div>
      </div>
    </div>

    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;padding-top:1rem;border-top:1px solid rgba(217,182,117,0.28);">
      <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--silver-beige);">
        WANT SIMILAR ARCHITECTURE IN SPRINT #06?
      </span>
      <button type="button" id="btn-modal-book-similar" class="chamfer-btn chamfer-btn-primary">
        Scope Similar Build
      </button>
    </div>
  `;

  document.getElementById('btn-modal-book-similar')?.addEventListener('click', () => {
    closeCaseModal();
    const messageEl = document.getElementById('input-message');
    if (messageEl && !messageEl.value.trim()) {
      messageEl.value = `Interested in an architecture sprint similar to ${project.code} (${project.title}).`;
    }
    scrollToSection('#contact-section', '#input-name');
  });

  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  if (closeBtn) {
    window.setTimeout(() => closeBtn.focus(), 40);
  }
}

function closeCaseModal() {
  const backdrop = document.getElementById('case-modal-backdrop');
  if (!backdrop || !backdrop.classList.contains('open')) return;
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (state.lastModalTrigger && typeof state.lastModalTrigger.focus === 'function') {
    state.lastModalTrigger.focus();
  }
}

function initModalHandlers() {
  const backdrop = document.getElementById('case-modal-backdrop');
  const closeBtn = document.getElementById('btn-close-modal');

  closeBtn?.addEventListener('click', closeCaseModal);
  backdrop?.addEventListener('click', (event) => {
    if (event.target === backdrop) closeCaseModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeCaseModal();
  });
}

function renderCases() {
  const mount = document.getElementById('case-grid-mount');
  if (!mount) return;
  const allCases = state.bootstrap.caseStudies || [];
  const filter = state.activeCaseFilter;

  const filtered =
    filter === 'ALL'
      ? allCases
      : allCases.filter((item) =>
          String(item.category || '')
            .toLowerCase()
            .includes(filter.toLowerCase())
        );

  if (filtered.length === 0) {
    mount.innerHTML = `<p style="color:var(--z-muted);font-family:var(--font-mono);">No case studies match filter "${escapeHtml(filter)}".</p>`;
    return;
  }

  mount.innerHTML = filtered
    .map((project) => {
      const topStack = (project.stack || [])
        .slice(0, 3)
        .map((t) => `<span class="chamfer-pill-badge" style="font-size:0.66rem;">${escapeHtml(t)}</span>`)
        .join('');

      return `
        <article
          class="case-card"
          data-case-id="${escapeHtml(project.id)}"
          tabindex="0"
          role="button"
          aria-label="Inspect case study ${escapeHtml(project.title)}"
        >
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.65rem;">
            <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--cyan-deep);font-weight:600;">
              ${escapeHtml(project.code)}
            </span>
            <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--gold-deep);text-transform:uppercase;">
              ${escapeHtml(project.category)}
            </span>
          </div>

          <h4 style="margin:0 0 0.45rem;font-family:var(--font-tech);font-size:1.2rem;line-height:1.2;">
            ${escapeHtml(project.title)}
          </h4>

          <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--terracotta);font-weight:600;margin-bottom:0.65rem;">
            IMPACT: ${escapeHtml(project.impactMetric)}
          </div>

          <p style="margin:0 0 1rem;color:var(--z-muted);font-size:0.9rem;">
            ${escapeHtml(project.summary)}
          </p>

          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:auto;margin-bottom:0.9rem;">
            ${topStack}
          </div>

          <div style="font-family:var(--font-tech);font-size:0.82rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--z-ink);">
            Inspect Architecture &rarr;
          </div>
        </article>
      `;
    })
    .join('');

  mount.querySelectorAll('[data-case-id]').forEach((card) => {
    const open = () => {
      const project = allCases.find((c) => c.id === card.dataset.caseId);
      if (project) openCaseModal(project, card);
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function initCaseFilters() {
  const filterBar = document.getElementById('case-filter-bar');
  if (!filterBar) return;

  filterBar.querySelectorAll('[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCaseFilter = btn.dataset.category || 'ALL';
      filterBar
        .querySelectorAll('[data-category]')
        .forEach((b) => b.classList.toggle('active', b === btn));
      renderCases();
    });
  });
}

/* ==========================================================================
   7. ORCHESTRATOR TELEMETRY (/api/health)
   ========================================================================== */
function renderTelemetry() {
  const pillEl = document.getElementById('orchestrator-telemetry');
  const detailEl = document.getElementById('orchestrator-meta-detail');
  const health = state.health;

  if (!pillEl) return;
  if (!health) {
    pillEl.textContent = 'STANDALONE MODE';
    if (detailEl) detailEl.textContent = 'Local vector state active.';
    return;
  }

  const planner = health.orchestrator?.planner || 'Neon';
  const ui = health.orchestrator?.ui || 'Carbon';
  const ux = health.orchestrator?.ux || 'Opus 5.5';
  const status = health.status || 'ONLINE';
  pillEl.textContent = `${status} · ${planner} × ${ui} × ${ux}`;

  if (detailEl) {
    const ts = health.timestamp ? new Date(health.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '';
    detailEl.textContent = `STORE: ${health.database || 'Neon Store'}${ts ? ` · HEARTBEAT: ${ts}` : ''}`;
  }
}

/* ==========================================================================
   8. MECHA-SHOJI AIRLOCK & MISSION CONDUIT (I -> VI)
   ========================================================================== */
function renderConduit() {
  const stages = state.bootstrap.conduitStages || [];
  if (stages.length === 0) return;

  if (state.activeConduitIndex >= stages.length) {
    state.activeConduitIndex = 0;
  }

  const idx = state.activeConduitIndex;
  const activeStage = stages[idx];
  const nodesMount = document.getElementById('conduit-nodes-mount');
  const lineFill = document.getElementById('conduit-line-fill');
  const detailMount = document.getElementById('conduit-detail-mount');
  const progressLabel = document.getElementById('conduit-progress-label');

  if (nodesMount) {
    nodesMount.innerHTML = stages
      .map((stage, i) => {
        const isActive = i <= idx;
        const isCurrent = i === idx;
        return `<button
          type="button"
          role="tab"
          aria-selected="${isCurrent}"
          aria-label="Stage ${escapeHtml(stage.roman)}: ${escapeHtml(stage.title)}"
          class="conduit-node${isActive ? ' active' : ''}"
          data-conduit-index="${i}"
        >${escapeHtml(stage.roman)}</button>`;
      })
      .join('');

    nodesMount.querySelectorAll('[data-conduit-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.conduitManualLock = true;
        state.activeConduitIndex = Number(btn.dataset.conduitIndex) || 0;
        renderConduit();
      });
    });
  }

  if (lineFill && stages.length > 1) {
    const pct = (idx / (stages.length - 1)) * 100;
    lineFill.style.width = `${pct}%`;
  }

  if (progressLabel) {
    progressLabel.textContent = `MISSION PROGRESS (${idx + 1}/${stages.length})`;
  }

  if (detailMount && activeStage) {
    detailMount.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:0.65rem;">
        <span class="telemetry-pill">STAGE ${escapeHtml(activeStage.roman)} // ${escapeHtml(activeStage.subtitle)}</span>
        <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--gold);">SPRINT TIMELINE: WEEK ${idx + 1}–${Math.min(8, idx + 2)}</span>
      </div>
      <h3 style="margin:0 0 0.45rem;font-family:var(--font-tech);font-size:1.45rem;color:var(--ivory-crisp);">
        ${escapeHtml(activeStage.title)}
      </h3>
      <p style="margin:0;color:var(--silver-beige);max-width:68ch;">
        ${escapeHtml(activeStage.detail)}
      </p>
    `;
  }
}

function initConduitAndAirlock() {
  const wrapper = document.getElementById('mecha-shoji-wrapper');
  const toggleBtn = document.getElementById('btn-toggle-airlock');
  const section = document.getElementById('conduit');

  const syncAirlockUI = (opened) => {
    if (!wrapper || !toggleBtn) return;
    wrapper.classList.toggle('opened', opened);
    toggleBtn.setAttribute('aria-expanded', String(opened));
    toggleBtn.textContent = opened ? 'Seal Airlock Doors' : 'Engage Airlock Doors';
  };

  if (toggleBtn && wrapper) {
    toggleBtn.addEventListener('click', () => {
      state.airlockUserToggled = true;
      const next = !wrapper.classList.contains('opened');
      syncAirlockUI(next);
    });
  }

  if ('IntersectionObserver' in window && section && wrapper) {
    const airlockObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !state.airlockUserToggled) {
            syncAirlockUI(true);
          }
        });
      },
      { threshold: 0.22 }
    );
    airlockObserver.observe(section);
  }

  // Scroll-linked progress across I..VI until user manually clicks a specific stage
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (state.conduitManualLock || !section || ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const stages = state.bootstrap.conduitStages || [];
        if (stages.length === 0) return;

        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const start = vh * 0.72;
        const end = -rect.height * 0.15;
        const raw = (start - rect.top) / Math.max(1, start - end);
        const clamped = Math.max(0, Math.min(1, raw));
        const nextIdx = Math.min(stages.length - 1, Math.floor(clamped * stages.length));

        if (nextIdx !== state.activeConduitIndex && rect.top < vh && rect.bottom > 0) {
          state.activeConduitIndex = nextIdx;
          renderConduit();
        }
      });
    },
    { passive: true }
  );
}

/* ==========================================================================
   9. 8-PHASE CRAFT MATRIX (32 NOTCHED CARDS)
   ========================================================================== */
function renderMatrix() {
  const mount = document.getElementById('matrix-grid-mount');
  if (!mount) return;
  const phases = state.bootstrap.craftMatrix || [];

  mount.innerHTML = phases
    .map((phaseGroup) => {
      const cardsHtml = (phaseGroup.items || [])
        .map((item) => {
          const tiltedClass = item.rotated ? ' tilted' : '';
          return `
            <article class="notched-card${tiltedClass}">
              <span style="display:inline-block;font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.1em;color:var(--cyan);margin-bottom:0.4rem;">
                ${escapeHtml(item.tag)}
              </span>
              <h4 style="margin:0;font-family:var(--font-tech);font-size:1rem;line-height:1.25;">
                ${escapeHtml(item.title)}
              </h4>
            </article>
          `;
        })
        .join('');

      return `
        <div class="matrix-row">
          <div class="matrix-phase-col">
            <span style="font-family:var(--font-mono);font-size:0.74rem;letter-spacing:0.12em;color:var(--gold);text-transform:uppercase;">
              ${escapeHtml(phaseGroup.phase)}
            </span>
            <h3 style="margin:0.3rem 0 0;font-family:var(--font-tech);font-size:1.12rem;line-height:1.2;color:var(--ivory-crisp);">
              ${escapeHtml(phaseGroup.title)}
            </h3>
          </div>
          <div class="matrix-cards-col">
            ${cardsHtml}
          </div>
        </div>
      `;
    })
    .join('');
}

/* ==========================================================================
   10. FAQ ACCORDION
   ========================================================================== */
function renderFaq() {
  const mount = document.getElementById('faq-list-mount');
  if (!mount) return;
  const faqs = state.bootstrap.faqs || [];

  mount.innerHTML = faqs
    .map((item, idx) => {
      const isOpen = idx === 0;
      const drawerId = `faq-drawer-${item.number ?? idx + 1}`;
      return `
        <article class="faq-item${isOpen ? ' open' : ''}">
          <button
            type="button"
            class="faq-trigger"
            aria-expanded="${isOpen}"
            aria-controls="${drawerId}"
          >
            <span>
              <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--cyan);margin-right:0.6rem;">
                ${pad2(item.number ?? idx + 1)}
              </span>
              ${escapeHtml(item.question)}
            </span>
          </button>
          <div id="${drawerId}" class="faq-drawer">
            <p style="margin:0;">${escapeHtml(item.answer)}</p>
          </div>
        </article>
      `;
    })
    .join('');

  mount.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const nextOpen = !item.classList.contains('open');
      item.classList.toggle('open', nextOpen);
      trigger.setAttribute('aria-expanded', String(nextOpen));
    });
  });
}

/* ==========================================================================
   11. CONTACT TRANSMISSION FORM (POST /api/contact)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const resultEl = document.getElementById('contact-result');
  const submitBtn = document.getElementById('btn-submit-contact');

  if (!form || !resultEl || !submitBtn) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('input-name')?.value.trim() || '';
    const email = document.getElementById('input-email')?.value.trim() || '';
    const projectType = document.getElementById('input-project-type')?.value || 'Custom Sprint';
    const timeline = document.getElementById('input-timeline')?.value || 'Q1 2027';
    const message = document.getElementById('input-message')?.value.trim() || '';

    const errors = [];
    if (!name) errors.push('Please enter your name.');
    if (!email || !/^[^\s@]+@[^\s@]+$/.test(email)) {
      errors.push('Please enter a valid email address.');
    }
    if (message.length < 5) {
      errors.push('Please share a brief message (at least 5 characters).');
    }

    if (errors.length > 0) {
      resultEl.innerHTML = `
        <div style="padding:0.85rem 1rem;border:1px solid var(--terracotta);background:rgba(200,75,66,0.14);color:var(--ivory-crisp);font-family:var(--font-mono);font-size:0.8rem;">
          ${escapeHtml(errors.join(' '))}
        </div>
      `;
      return;
    }

    const originalLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Transmitting...';
    resultEl.innerHTML = `
      <div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--cyan);">
        Encrypting &amp; dispatching brief to Neon ledger...
      </div>
    `;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({ name, email, projectType, timeline, message })
      });

      const rawText = await res.text();
      let payload = null;
      try {
        payload = rawText ? JSON.parse(rawText) : null;
      } catch {
        payload = null;
      }
      let tx = null;
      let staticMode = false;

      if (res.status === 404 || res.status === 405) {
        staticMode = true;
        const hex = Math.floor(Math.random() * 0xffff).toString(16).toUpperCase().padStart(4, '0');
        tx = {
          ticket: `NEON-2027-${hex}`,
          name,
          email,
          projectType,
          timeline,
          message,
          createdAt: new Date().toISOString()
        };
        try {
          const prev = JSON.parse(localStorage.getItem('neon_transmissions') || '[]');
          prev.push(tx);
          localStorage.setItem('neon_transmissions', JSON.stringify(prev));
        } catch {}
      } else {
        if (!res.ok || !payload?.ok) {
          throw new Error(payload?.error || rawText || `Transmission rejected (${res.status})`);
        }
        tx = payload.transmission || {};
      }

      const timestamp = tx.createdAt
        ? new Date(tx.createdAt).toLocaleString()
        : new Date().toLocaleString();

      resultEl.innerHTML = `
        <div class="ticket-receipt">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;border-bottom:1px dashed rgba(30,27,24,0.3);padding-bottom:0.5rem;margin-bottom:0.65rem;">
            <strong>TRANSMISSION CONFIRMED</strong>
            <span style="background:#12141C;color:#2CE5D8;padding:0.2rem 0.55rem;font-weight:700;">
              ${escapeHtml(tx.ticket || 'NEON-2027-0001')}
            </span>
          </div>
          <div><strong>SENDER:</strong> ${escapeHtml(tx.name || name)} (${escapeHtml(tx.email || email)})</div>
          <div><strong>SCOPE:</strong> ${escapeHtml(tx.projectType || projectType)} &middot; ${escapeHtml(tx.timeline || timeline)}</div>
          <div><strong>LOGGED:</strong> ${escapeHtml(timestamp)}</div>
          <div style="margin-top:0.55rem;color:#0E8A82;">
            &check; ${staticMode ? 'Logged locally (Static Preview Mode). Run `npm start` for Neon API persistence.' : 'Persisted to Neon Ledger. Expect your tailored audit within 24 hours.'}
          </div>
        </div>
      `;

      form.reset();
    } catch (err) {
      resultEl.innerHTML = `
        <div style="padding:0.85rem 1rem;border:1px solid var(--terracotta);background:rgba(200,75,66,0.16);color:var(--ivory-crisp);font-family:var(--font-mono);font-size:0.8rem;">
          TRANSMISSION ERROR: ${escapeHtml(err.message)}
        </div>
      `;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });
}

/* ==========================================================================
   BOOTSTRAP ORCHESTRATION
   ========================================================================== */
async function bootstrapApp() {
  initCountdown();
  initHeroStage();
  initNavigation();
  initCodexControls();
  initCaseFilters();
  initModalHandlers();
  initConduitAndAirlock();
  initContactForm();

  // Render initial fallback immediately while network resolves
  renderBentoGrid();
  renderCodex();
  renderCohorts();
  renderCases();
  renderConduit();
  renderMatrix();
  renderFaq();

  const [bootstrapResult, healthResult] = await Promise.allSettled([
    fetchJson('/api/bootstrap').catch(() => fetchJson('./data/neon_store.json')),
    fetchJson('/api/health')
  ]);

  if (bootstrapResult.status === 'fulfilled' && bootstrapResult.value) {
    state.bootstrap = {
      ...FALLBACK_BOOTSTRAP,
      ...bootstrapResult.value
    };
  } else if (bootstrapResult.status === 'rejected') {
    console.warn('[Bootstrap] Using fallback state:', bootstrapResult.reason);
  }

  if (healthResult.status === 'fulfilled' && healthResult.value) {
    state.health = healthResult.value;
  } else {
    state.health = {
      status: 'STATIC LIVE',
      orchestrator: { planner: 'Neon', ui: 'Carbon', ux: 'Opus 5.5' },
      database: 'Neon Static Snapshot',
      timestamp: new Date().toISOString()
    };
  }

  renderCodex();
  renderCohorts();
  renderCases();
  renderTelemetry();
  renderConduit();
  renderMatrix();
  renderFaq();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapApp);
} else {
  bootstrapApp();
}
