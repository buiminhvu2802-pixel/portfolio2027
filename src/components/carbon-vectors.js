/**
 * Carbon Vector UI & SVG Component Library — Portfolio 2027
 * Pure ES Module providing multi-layer Cyber-Architect hero art,
 * 4 futuristic Chibi Anomaly portraits, and 6 Bento technical diagrams.
 */

/**
 * Generates the multi-layer Cyber-Architect Hero SVG illustration.
 * Required groups:
 *  - #svg-layer-orbit (orbital rings, holo-drone, crystals, geometric clouds)
 *  - #svg-layer-holo  (AR monocle visor, wireframe cards, beam, project badge)
 *  - #svg-layer-bezier (vector anchor nodes & handles, hidden by default)
 * All character fills carry `.char-fill` for instant wireframe toggling.
 * @returns {string}
 */
export function getCyberArchitectHeroSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 480" width="100%" height="100%" role="img" aria-label="Cyber-Architect manipulating floating holographic UI wireframes alongside a levitating holo-lantern drone">
  <defs>
    <linearGradient id="hero-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F2DBA4"/>
      <stop offset="50%" stop-color="#D9B675"/>
      <stop offset="100%" stop-color="#9E7B3B"/>
    </linearGradient>
    <linearGradient id="hero-banner-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#152B36"/>
      <stop offset="58%" stop-color="#216E74"/>
      <stop offset="100%" stop-color="#C89E54"/>
    </linearGradient>
    <linearGradient id="hero-cloud-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E7EEF4"/>
      <stop offset="100%" stop-color="#C6D4E1"/>
    </linearGradient>
    <linearGradient id="hero-jacket-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="65%" stop-color="#EDF1F5"/>
      <stop offset="100%" stop-color="#D4DDE6"/>
    </linearGradient>
    <linearGradient id="hero-suit-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#272C3D"/>
      <stop offset="100%" stop-color="#141720"/>
    </linearGradient>
    <radialGradient id="hero-cyan-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7DFFF7" stop-opacity="0.85"/>
      <stop offset="55%" stop-color="#2CE5D8" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#2CE5D8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hero-beam-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#84FFF6" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#2CE5D8" stop-opacity="0.18"/>
    </linearGradient>
    <filter id="hero-soft-shadow" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#12141C" flood-opacity="0.16"/>
    </filter>
  </defs>

  <!-- =========================================================
       LAYER 1: ORBITAL TELEMETRY, CLOUDS, CRYSTALS & HOLO DRONE
       ========================================================= -->
  <g id="svg-layer-orbit">
    <!-- Subtle Blueprint Drafting Hairlines -->
    <g stroke="#6E6559" stroke-opacity="0.16" stroke-width="1" fill="none">
      <line x1="20" y1="226" x2="800" y2="226"/>
      <line x1="436" y1="16" x2="436" y2="466"/>
      <rect x="28" y="138" width="96" height="196" stroke-dasharray="3 4"/>
      <path d="M 18 28 L 56 28 M 18 28 L 18 58 M 802 28 L 764 28 M 802 28 L 802 58"/>
      <path d="M 18 452 L 56 452 M 18 452 L 18 422 M 802 452 L 764 452 M 802 452 L 802 422"/>
    </g>

    <!-- Corner Gold Telemetry Ticks -->
    <g fill="none" stroke="url(#hero-gold-grad)" stroke-width="2">
      <path d="M 14 48 V 18 H 48"/>
      <path d="M 806 48 V 18 H 772"/>
      <path d="M 14 432 V 462 H 48"/>
      <path d="M 806 432 V 462 H 772"/>
    </g>
    <g fill="#D9B675" opacity="0.85">
      <path d="M 56 21 h12 l-6 8 h-12z M 72 21 h12 l-6 8 h-12z M 88 21 h12 l-6 8 h-12z"/>
      <path d="M 716 21 h12 l6 8 h-12z M 732 21 h12 l6 8 h-12z M 748 21 h12 l6 8 h-12z"/>
    </g>

    <!-- Concentric Gold Orbital Telemetry Rings -->
    <g fill="none" transform="translate(436, 224)">
      <circle r="210" stroke="#D9B675" stroke-width="1.2" stroke-opacity="0.48" stroke-dasharray="8 8"/>
      <circle r="184" stroke="url(#hero-gold-grad)" stroke-width="2.2" stroke-opacity="0.78"/>
      <circle r="154" stroke="#D9B675" stroke-width="1.25" stroke-opacity="0.58"/>
      <circle r="122" stroke="#D9B675" stroke-width="0.9" stroke-opacity="0.35" stroke-dasharray="3 5"/>
      <!-- Orbital Satellite Nodes -->
      <circle cx="130" cy="-130" r="4" fill="#D9B675"/>
      <circle cx="184" cy="0" r="3.5" fill="#2CE5D8" stroke="#1E1B18" stroke-width="1"/>
      <circle cx="-184" cy="0" r="3.5" fill="#D9B675"/>
      <circle cx="-122" cy="138" r="3" fill="#D9B675"/>
      <circle cx="108" cy="148" r="4.5" fill="#D9B675"/>
      <!-- Right-side Gold Circuit Line -->
      <path d="M 184 132 H 268 L 296 104 H 382" stroke="url(#hero-gold-grad)" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
    </g>

    <!-- Top-Right Layered Geometric Cloud Ribbon -->
    <g stroke="#1E1B18" stroke-width="1.5" stroke-linejoin="round">
      <path d="M 596 96 L 672 96 C 686 96 694 84 710 84 C 724 84 734 72 752 72 C 770 72 782 86 806 86 L 806 96 L 764 96 L 748 106 L 622 106 Z" fill="url(#hero-cloud-grad)"/>
      <path d="M 622 106 L 748 106 L 764 96 L 792 96 L 792 108 L 635 108 Z" fill="#B2C3D4"/>
      <path d="M 738 164 L 774 164 C 784 164 790 154 806 154 L 806 168 L 745 168 Z" fill="url(#hero-cloud-grad)"/>
    </g>

    <!-- Bottom-Left Layered Geometric Cloud Ribbon -->
    <g stroke="#1E1B18" stroke-width="1.5" stroke-linejoin="round">
      <path d="M 12 368 L 44 368 C 56 368 62 352 78 352 C 96 352 104 370 122 370 C 138 370 148 378 168 378 L 194 378 L 178 390 L 66 390 L 52 398 L 12 398 Z" fill="url(#hero-cloud-grad)"/>
      <path d="M 12 398 L 154 398 L 172 388 L 182 392 L 152 406 L 12 406 Z" fill="#B2C3D4"/>
    </g>

    <!-- Faceted Hovering Cyan & Gold Crystals -->
    <g stroke="#1E1B18" stroke-width="1.4" stroke-linejoin="round">
      <!-- Top-Left Crystal -->
      <polygon points="94,76 108,100 94,126 80,100" fill="#2CE5D8"/>
      <polygon points="94,76 108,100 94,104" fill="#9EFFF8"/>
      <polygon points="94,104 108,100 94,126" fill="#149A93"/>
      <!-- Top-Right Crystal -->
      <polygon points="576,68 591,96 576,126 561,96" fill="#2CE5D8"/>
      <polygon points="576,68 591,96 576,100" fill="#9EFFF8"/>
      <polygon points="576,100 591,96 576,126" fill="#149A93"/>
      <!-- Small Gold Diamond Crystal -->
      <polygon points="614,56 621,70 614,84 607,70" fill="#D9B675"/>
      <!-- Bottom-Left Crystal -->
      <polygon points="146,388 158,410 146,434 134,410" fill="#2CE5D8"/>
      <polygon points="146,388 158,410 146,414" fill="#9EFFF8"/>
      <!-- Bottom-Right Crystal -->
      <polygon points="718,324 732,350 718,378 704,350" fill="#2CE5D8"/>
      <polygon points="718,324 732,350 718,354" fill="#9EFFF8"/>
      <polygon points="718,354 732,350 718,378" fill="#149A93"/>
      <polygon points="738,302 745,316 738,330 731,316" fill="#D9B675"/>
    </g>

    <!-- Levitating Holo-Lantern Drone (Animated via .holo-drone / #hero-holo-drone) -->
    <g id="hero-holo-drone" class="holo-drone" transform="translate(682, 174)">
      <!-- Thruster Cyan Plume -->
      <ellipse cx="0" cy="76" rx="22" ry="42" fill="url(#hero-cyan-glow)"/>
      <polygon points="-14,48 14,48 0,94" fill="#2CE5D8" opacity="0.38"/>
      <!-- Drone Chassis -->
      <path d="M -32 -28 L 0 -46 L 32 -28 L 32 34 L 0 50 L -32 34 Z" fill="#E8EEF4" stroke="#1E1B18" stroke-width="2" stroke-linejoin="round"/>
      <!-- Left & Right Stabilizer Fins -->
      <path d="M -32 -20 L -42 -12 L -42 22 L -32 30 Z" fill="#9EB0C4" stroke="#1E1B18" stroke-width="1.6"/>
      <path d="M 32 -20 L 42 -12 L 42 22 L 32 30 Z" fill="#1D2230" stroke="#1E1B18" stroke-width="1.6"/>
      <!-- Top Gold Lantern Cap -->
      <polygon points="0,-42 24,-28 0,-16 -24,-28" fill="url(#hero-gold-grad)" stroke="#1E1B18" stroke-width="1.5"/>
      <!-- Center Dark Core & Telemetry Panels -->
      <polygon points="-24,-14 -4,-4 -4,36 -24,26" fill="#FBF8EE" stroke="#1E1B18" stroke-width="1.4"/>
      <rect x="-19" y="-4" width="10" height="22" rx="1" fill="#D9B675" opacity="0.85"/>
      <polygon points="4,-4 24,-14 24,26 4,36" fill="#1A1F2D" stroke="#1E1B18" stroke-width="1.4"/>
      <!-- Glowing Cyan Core Emblem on Drone -->
      <polygon points="14,3 20,9 14,17 8,9" fill="#2CE5D8"/>
      <line x1="-18" y1="26" x2="-8" y2="30" stroke="#2CE5D8" stroke-width="2"/>
      <!-- Bottom Nozzle -->
      <path d="M -16 42 L 0 52 L 16 42 L 12 52 L -12 52 Z" fill="#465468" stroke="#1E1B18" stroke-width="1.5"/>
    </g>
  </g>

  <!-- =========================================================
       LAYER 2: FUTURISTIC CYBER-ARCHITECT CHARACTER (.char-fill)
       ========================================================= -->
  <g id="svg-layer-character" stroke="#1E1B18" stroke-linecap="round" stroke-linejoin="round">
    <!-- Flowing Silver-White Ponytail Behind Right Shoulder -->
    <path class="char-fill" d="M 454 134 C 504 126 544 142 586 138 C 568 152 552 154 532 152 C 556 164 576 166 602 162 C 578 178 548 182 518 172 C 538 190 554 198 574 198 C 542 204 510 194 484 176 L 444 152 Z" fill="#DDE7F0" stroke-width="2"/>
    <path class="char-fill" d="M 468 150 C 512 156 546 168 584 166 C 554 178 518 178 486 164 Z" fill="#9BF8F0" stroke-width="1"/>

    <!-- Inner Tactical Obsidian Bodysuit -->
    <path class="char-fill" d="M 358 184 L 466 184 L 486 356 L 474 474 L 344 474 L 346 352 Z" fill="url(#hero-suit-grad)" stroke-width="2"/>
    <!-- Gold Chest Tech Trim & Sternum Hex Clasp -->
    <path class="char-fill" d="M 378 198 L 410 234 L 444 198" fill="none" stroke="#D9B675" stroke-width="2.4"/>
    <path class="char-fill" d="M 410 234 V 338" fill="none" stroke="#D9B675" stroke-width="2"/>
    <polygon class="char-fill" points="410,242 422,250 422,268 410,276 398,268 398,250" fill="#232838" stroke="#D9B675" stroke-width="2"/>
    <circle class="char-fill" cx="410" cy="259" r="3.5" fill="#2CE5D8" stroke="none"/>
    <!-- Tactical Belt & Hip Harness -->
    <path class="char-fill" d="M 352 384 L 484 376 L 488 398 L 348 408 Z" fill="#1A1D28" stroke-width="2"/>
    <rect class="char-fill" x="322" y="388" width="44" height="54" rx="6" transform="rotate(-6 344 415)" fill="#1F2433" stroke-width="2"/>
    <path class="char-fill" d="M 454 398 L 468 412 L 456 426 L 444 412 Z" fill="#D9B675" stroke-width="1.5"/>

    <!-- Left Arm & Cyber-Glove (Viewer's Right) -->
    <path class="char-fill" d="M 484 194 L 542 292 L 592 382 L 552 398 L 496 312 L 468 250 Z" fill="url(#hero-jacket-grad)" stroke-width="2"/>
    <path class="char-fill" d="M 548 378 L 594 366 L 604 384 L 556 398 Z" fill="#D9B675" stroke-width="1.8"/>
    <path class="char-fill" d="M 556 398 L 602 386 L 626 428 L 608 446 L 586 430 L 574 446 L 556 428 Z" fill="#1A1E2A" stroke-width="2"/>
    <polygon class="char-fill" points="584,398 598,412 586,422 574,408" fill="#D9B675" stroke-width="1.4"/>

    <!-- White & Obsidian Neo-Tech Jacket Panels & High Collar -->
    <!-- Back Inner Collar -->
    <path class="char-fill" d="M 356 154 L 336 112 L 462 110 L 448 156 Z" fill="#171B26" stroke-width="2"/>
    <!-- Left Jacket Wing (Viewer's Left) -->
    <path class="char-fill" d="M 354 152 L 314 190 L 306 276 L 348 364 L 312 456 L 352 470 L 378 358 L 386 226 Z" fill="url(#hero-jacket-grad)" stroke-width="2"/>
    <!-- Right Jacket Wing (Viewer's Right) -->
    <path class="char-fill" d="M 448 152 L 494 188 L 538 282 L 512 392 L 492 474 L 468 474 L 466 364 L 444 218 Z" fill="url(#hero-jacket-grad)" stroke-width="2"/>
    <!-- High Flared White Collar Outer Trim -->
    <path class="char-fill" d="M 342 152 L 326 112 L 358 144 L 368 186 Z" fill="#FFFFFF" stroke-width="2"/>
    <path class="char-fill" d="M 454 148 L 470 110 L 438 146 L 430 186 Z" fill="#FFFFFF" stroke-width="2"/>
    <!-- Gold Brass Jacket Piping & Geometric Lapel Accents -->
    <path class="char-fill" d="M 326 112 L 362 146 L 382 222 L 372 356 L 338 462" fill="none" stroke="#D9B675" stroke-width="3"/>
    <path class="char-fill" d="M 470 110 L 440 146 L 446 218 L 464 364 L 484 470" fill="none" stroke="#D9B675" stroke-width="3"/>
    <path class="char-fill" d="M 464 218 L 502 274 L 484 342 L 456 266 Z" fill="#1A1E2A" stroke="#D9B675" stroke-width="2"/>
    <polygon class="char-fill" points="326,208 338,200 344,216 332,226" fill="#D9B675" stroke-width="1.4"/>

    <!-- Right Arm & Reaching Cyber-Gloved Hand (Viewer's Left) -->
    <path class="char-fill" d="M 348 186 L 284 226 L 262 276 L 308 292 L 334 252 Z" fill="url(#hero-jacket-grad)" stroke-width="2"/>
    <path class="char-fill" d="M 262 246 L 298 266 L 286 286 L 250 264 Z" fill="#D9B675" stroke-width="1.8"/>
    <!-- Reaching Fingerless Cyber-Glove -->
    <path class="char-fill" d="M 250 264 L 236 244 L 204 226 C 194 222 194 210 206 210 L 230 218 L 210 192 C 202 184 212 174 220 182 L 242 204 L 228 170 C 224 160 236 154 242 164 L 256 196 L 254 162 C 254 152 266 152 268 164 L 272 202 L 284 190 C 292 182 302 190 294 202 L 278 232 L 284 256 Z" fill="#232836" stroke-width="2"/>
    <!-- Skin Fingertips on Reaching Hand -->
    <path class="char-fill" d="M 206 210 L 198 206 C 193 204 194 214 202 218 Z" fill="#F2D0B6" stroke-width="1.4"/>
    <path class="char-fill" d="M 220 182 L 213 175 C 208 170 216 164 223 172 Z" fill="#F2D0B6" stroke-width="1.4"/>
    <path class="char-fill" d="M 242 164 L 238 154 C 235 148 244 146 248 156 Z" fill="#F2D0B6" stroke-width="1.4"/>
    <path class="char-fill" d="M 268 164 L 268 154 C 268 148 276 149 275 159 Z" fill="#F2D0B6" stroke-width="1.4"/>

    <!-- Neck & Head -->
    <path class="char-fill" d="M 384 144 L 380 182 L 410 198 L 434 180 L 428 142 Z" fill="#E3B698" stroke-width="1.8"/>
    <path class="char-fill" d="M 374 86 C 370 116 376 144 396 160 C 402 165 410 165 418 160 C 436 146 444 120 442 88 Z" fill="#F6D7BF" stroke-width="2"/>
    <!-- Left Ear -->
    <path class="char-fill" d="M 438 112 C 446 108 450 120 442 130 Z" fill="#EBBFA0" stroke-width="1.6"/>

    <!-- Expressive Anime Eyes & Facial Features -->
    <g stroke-width="1.8">
      <!-- Brows -->
      <path d="M 380 107 L 398 110" fill="none" stroke="#1E1B18" stroke-width="2.1"/>
      <path d="M 414 109 L 432 105" fill="none" stroke="#1E1B18" stroke-width="2.1"/>
      <!-- Viewer-Left Eye -->
      <ellipse cx="390" cy="117" rx="7" ry="5.5" fill="#FFFFFF" stroke="#1E1B18" stroke-width="1.4"/>
      <circle class="char-fill" cx="390" cy="117" r="4" fill="#2CE5D8" stroke="#144446" stroke-width="1.2"/>
      <circle cx="390" cy="117" r="1.8" fill="#12141C" stroke="none"/>
      <circle cx="388" cy="115" r="1.3" fill="#FFFFFF" stroke="none"/>
      <!-- Viewer-Right Eye (Under AR Monocle) -->
      <ellipse cx="422" cy="117" rx="7" ry="5.5" fill="#FFFFFF" stroke="#1E1B18" stroke-width="1.4"/>
      <circle class="char-fill" cx="422" cy="117" r="4" fill="#2CE5D8" stroke="#144446" stroke-width="1.2"/>
      <circle cx="422" cy="117" r="1.8" fill="#12141C" stroke="none"/>
      <circle cx="420" cy="115" r="1.3" fill="#FFFFFF" stroke="none"/>
      <!-- Nose & Mouth -->
      <path d="M 402 126 L 399 133 L 403 134" fill="none" stroke="#1E1B18" stroke-width="1.5"/>
      <path d="M 396 144 C 402 146 408 145 414 143" fill="none" stroke="#1E1B18" stroke-width="1.7"/>
    </g>

    <!-- Layered Silver-White Hair with Cyan Rim Highlight -->
    <path class="char-fill" d="M 374 114 L 354 118 L 368 96 L 346 84 L 372 74 L 360 52 L 386 60 L 396 34 L 408 56 C 428 42 454 44 472 58 L 456 68 L 484 74 L 462 90 L 486 106 L 454 112 L 456 136 L 442 114 L 430 100 L 414 114 L 404 94 L 390 112 L 382 96 Z" fill="#EDF3F8" stroke-width="2"/>
    <!-- Cel-Shading & Cyan Highlight Hair Locks -->
    <path class="char-fill" d="M 404 94 L 414 114 L 430 100 L 436 82 L 416 74 Z" fill="#D1DEE9" stroke-width="1.2"/>
    <path class="char-fill" d="M 454 68 L 484 74 L 462 90 L 486 106 L 454 112 L 460 88 Z" fill="#9BF8F0" stroke-width="1.2"/>
  </g>

  <!-- =========================================================
       LAYER 3: HOLOGRAPHIC VISOR, FLOATING CARDS, BEAM & BADGE
       ========================================================= -->
  <g id="svg-layer-holo">
    <!-- Glowing AR Monocle Visor over Architect's Left Eye -->
    <g transform="translate(408, 104)">
      <path d="M 2 6 L 34 2 L 46 8 L 42 26 L 8 28 L 0 18 Z" fill="#2CE5D8" fill-opacity="0.32" stroke="#2CE5D8" stroke-width="1.8"/>
      <!-- Gold Temple Sensor Unit -->
      <rect x="40" y="3" width="12" height="19" rx="2" fill="url(#hero-gold-grad)" stroke="#1E1B18" stroke-width="1.4"/>
      <circle cx="46" cy="9" r="2" fill="#2CE5D8"/>
      <!-- HUD Reticle Ticks Inside Visor -->
      <line x1="8" y1="14" x2="20" y2="14" stroke="#A6FFF9" stroke-width="1.2"/>
      <line x1="26" y1="11" x2="34" y2="11" stroke="#A6FFF9" stroke-width="1"/>
    </g>

    <!-- Floating "PROJECT: NEO-SPHERE" Banner & Tool Icons -->
    <g transform="translate(148, 72) rotate(-5)">
      <path d="M 0 0 L 210 0 L 198 30 L -6 30 Z" fill="url(#hero-banner-grad)" stroke="#D9B675" stroke-width="1.8"/>
      <!-- Holographic Sphere Glyph -->
      <circle cx="20" cy="15" r="8" fill="none" stroke="#2CE5D8" stroke-width="1.6"/>
      <circle cx="20" cy="15" r="3" fill="#2CE5D8"/>
      <text x="36" y="20" fill="#F4F0E6" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="13.5" letter-spacing="1.2">PROJECT: NEO-SPHERE</text>
      <!-- 4 Mini Chamfered Tool Badges -->
      <g transform="translate(24, 37)">
        <rect x="0" y="0" width="20" height="20" rx="3" fill="#B8914E" stroke="#1E1B18" stroke-width="1.2"/>
        <polygon points="10,4 16,10 10,16 4,10" fill="#2CE5D8"/>
        <rect x="28" y="0" width="20" height="20" rx="3" fill="#B8914E" stroke="#1E1B18" stroke-width="1.2"/>
        <rect x="33" y="5" width="10" height="10" fill="none" stroke="#F4F0E6" stroke-width="1.3"/>
        <rect x="56" y="0" width="20" height="20" rx="3" fill="#B8914E" stroke="#1E1B18" stroke-width="1.2"/>
        <circle cx="66" cy="10" r="4" fill="#F4F0E6"/>
        <rect x="84" y="0" width="20" height="20" rx="3" fill="#B8914E" stroke="#1E1B18" stroke-width="1.2"/>
        <path d="M 89 10 H 99 M 94 5 V 15" stroke="#F4F0E6" stroke-width="1.5"/>
      </g>
    </g>

    <!-- Cyan Interaction Beam from Reaching Hand to Floating Cards -->
    <g>
      <circle cx="232" cy="194" r="34" fill="url(#hero-cyan-glow)"/>
      <path d="M 222 198 C 216 238 214 280 226 324" fill="none" stroke="url(#hero-beam-grad)" stroke-width="4" stroke-linecap="round"/>
      <path d="M 238 194 L 316 266" fill="none" stroke="#2CE5D8" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.8"/>
      <circle cx="222" cy="198" r="4" fill="#A6FFF9"/>
    </g>

    <!-- Floating Isometric Wireframe Card 1 (Top-Left) -->
    <g filter="url(#hero-soft-shadow)" transform="translate(82, 146) skewY(12)">
      <rect x="0" y="0" width="114" height="86" fill="#FAF8F0" stroke="#1E1B18" stroke-width="1.5"/>
      <rect x="0" y="0" width="114" height="15" fill="#D9B675" stroke="#1E1B18" stroke-width="1.4"/>
      <text x="88" y="11" fill="#1E1B18" font-family="'JetBrains Mono', monospace" font-size="8.5">_ □ ×</text>
      <!-- Wireframe Blueprint Boxes -->
      <rect x="8" y="23" width="24" height="54" fill="none" stroke="#6E6559" stroke-width="1.1"/>
      <rect x="38" y="23" width="32" height="24" fill="none" stroke="#6E6559" stroke-width="1.1"/>
      <line x1="38" y1="23" x2="70" y2="47" stroke="#6E6559" stroke-width="0.9"/>
      <line x1="70" y1="23" x2="38" y2="47" stroke="#6E6559" stroke-width="0.9"/>
      <rect x="75" y="23" width="30" height="24" fill="none" stroke="#6E6559" stroke-width="1.1"/>
      <rect x="38" y="53" width="67" height="24" fill="none" stroke="#6E6559" stroke-width="1.1"/>
      <line x1="38" y1="53" x2="105" y2="77" stroke="#6E6559" stroke-width="0.9"/>
    </g>

    <!-- Floating Isometric Card 2: ARCHITECTURE INDEX (Bottom-Left) -->
    <g filter="url(#hero-soft-shadow)" transform="translate(154, 272) skewY(11)">
      <rect x="0" y="0" width="136" height="92" fill="#FAF8F0" stroke="#1E1B18" stroke-width="1.5"/>
      <rect x="0" y="0" width="136" height="16" fill="#D9B675" stroke="#1E1B18" stroke-width="1.4"/>
      <text x="6" y="11.5" fill="#1E1B18" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="9.5">ARCHITECTURE INDEX</text>
      <text x="112" y="11.5" fill="#1E1B18" font-family="'JetBrains Mono', monospace" font-size="8">□ ×</text>
      <!-- Mini Content Layout -->
      <rect x="10" y="24" width="46" height="5" fill="#D9B675"/>
      <rect x="10" y="34" width="34" height="3" fill="#6E6559" opacity="0.65"/>
      <rect x="10" y="42" width="42" height="3" fill="#6E6559" opacity="0.65"/>
      <circle cx="15" cy="57" r="4.5" fill="none" stroke="#D9B675" stroke-width="1.3"/>
      <circle cx="28" cy="57" r="4.5" fill="none" stroke="#D9B675" stroke-width="1.3"/>
      <circle cx="41" cy="57" r="4.5" fill="none" stroke="#D9B675" stroke-width="1.3"/>
      <path d="M 62 32 H 76 V 54 H 90" fill="none" stroke="#2CE5D8" stroke-width="1.8"/>
      <rect x="94" y="28" width="32" height="4" fill="#6E6559" opacity="0.7"/>
      <rect x="94" y="36" width="26" height="4" fill="#6E6559" opacity="0.5"/>
      <!-- Mini Cyan Histogram -->
      <g fill="#2CE5D8">
        <rect x="82" y="72" width="5" height="12"/>
        <rect x="90" y="66" width="5" height="18"/>
        <rect x="98" y="70" width="5" height="14"/>
        <rect x="106" y="61" width="5" height="23"/>
        <rect x="114" y="68" width="5" height="16"/>
        <rect x="122" y="63" width="5" height="21"/>
      </g>
    </g>

    <!-- Floating Isometric Card 3: ANALYSIS GRAPH (Foreground Dark Glassmorphic) -->
    <g filter="url(#hero-soft-shadow)" transform="translate(250, 232) skewY(11)">
      <rect x="0" y="0" width="166" height="96" fill="#12141C" fill-opacity="0.88" stroke="#D9B675" stroke-width="1.6"/>
      <rect x="0" y="0" width="166" height="17" fill="url(#hero-gold-grad)" fill-opacity="0.9"/>
      <text x="8" y="12" fill="#1E1B18" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="9.5">ANALYSIS GRAPH</text>
      <text x="140" y="12" fill="#1E1B18" font-family="'JetBrains Mono', monospace" font-size="8.5">_ □ ×</text>
      <!-- Chart Gridlines -->
      <g stroke="#2CE5D8" stroke-opacity="0.18" stroke-width="0.9">
        <line x1="12" y1="34" x2="154" y2="34"/>
        <line x1="12" y1="52" x2="154" y2="52"/>
        <line x1="12" y1="70" x2="154" y2="70"/>
        <line x1="48" y1="26" x2="48" y2="82"/>
        <line x1="94" y1="26" x2="94" y2="82"/>
        <line x1="138" y1="26" x2="138" y2="82"/>
      </g>
      <!-- Cyan & Gold Waveform Lines -->
      <polyline points="12,72 34,58 58,64 86,38 114,54 152,32" fill="none" stroke="#2CE5D8" stroke-width="2.2"/>
      <polyline points="12,76 42,46 70,56 96,42 124,62 152,44" fill="none" stroke="#D9B675" stroke-width="1.6"/>
      <circle cx="86" cy="38" r="3" fill="#2CE5D8"/>
      <circle cx="152" cy="32" r="3" fill="#84FFF6"/>
    </g>

    <!-- Telemetry Status Chip: 8A3F2C // ACTIVE -->
    <g transform="translate(274, 366) skewY(10)">
      <rect x="0" y="0" width="96" height="30" fill="#FAF8F0" stroke="#D9B675" stroke-width="1.5"/>
      <polygon points="14,5 23,10 23,20 14,25 5,20 5,10" fill="#171A24" stroke="#2CE5D8" stroke-width="1.2"/>
      <text x="32" y="19" fill="#1E1B18" font-family="'JetBrains Mono', monospace" font-weight="500" font-size="11.5">8A3F2C</text>
      <rect x="98" y="3" width="60" height="24" fill="#12141C" fill-opacity="0.88" stroke="#2CE5D8" stroke-width="1.2"/>
      <text x="108" y="18.5" fill="#2CE5D8" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="10.5" letter-spacing="1">ACTIVE</text>
    </g>
  </g>

  <!-- =========================================================
       LAYER 4: VECTOR ANCHOR NODES & CUBIC BEZIER GUIDES
       (Hidden by default; toggled via style or .show-bezier)
       ========================================================= -->
  <g id="svg-layer-bezier" style="display:none">
    <!-- Tangent Handles & Construction Rays -->
    <g stroke="#2CE5D8" stroke-width="1.2" stroke-dasharray="4 3" fill="none">
      <line x1="396" y1="34" x2="360" y2="52"/>
      <line x1="396" y1="34" x2="452" y2="30"/>
      <line x1="454" y1="134" x2="546" y2="124"/>
      <line x1="586" y1="138" x2="604" y2="162"/>
      <line x1="348" y1="186" x2="262" y2="226"/>
      <line x1="222" y1="198" x2="210" y2="274"/>
      <path d="M 82 146 L 416 232" stroke="#B84DFF" stroke-opacity="0.8"/>
      <path d="M 154 364 L 416 328" stroke="#B84DFF" stroke-opacity="0.8"/>
    </g>
    <!-- Cubic Bezier Curve Overlay -->
    <path d="M 396 34 C 446 32 496 68 486 106" fill="none" stroke="#B84DFF" stroke-width="1.6"/>
    <path d="M 454 134 C 504 126 544 142 586 138" fill="none" stroke="#2CE5D8" stroke-width="1.6"/>
    <!-- Anchor Vertex Squares -->
    <g fill="#FFFFFF" stroke="#2CE5D8" stroke-width="1.5">
      <rect x="392.5" y="30.5" width="7" height="7"/>
      <rect x="450.5" y="130.5" width="7" height="7"/>
      <rect x="582.5" y="134.5" width="7" height="7"/>
      <rect x="344.5" y="182.5" width="7" height="7"/>
      <rect x="218.5" y="194.5" width="7" height="7"/>
      <rect x="412.5" y="228.5" width="7" height="7"/>
    </g>
    <!-- Tangent Knob Circles -->
    <g fill="#B84DFF" stroke="#FFFFFF" stroke-width="1.2">
      <circle cx="360" cy="52" r="4"/>
      <circle cx="452" cy="30" r="4"/>
      <circle cx="546" cy="124" r="4"/>
      <circle cx="262" cy="226" r="4"/>
      <circle cx="210" cy="274" r="4"/>
    </g>
    <!-- Vector Telemetry Labels -->
    <g font-family="'JetBrains Mono', monospace" font-size="9.5" fill="#2CE5D8">
      <text x="458" y="26">C1(452,30)</text>
      <text x="554" y="122">κ=0.552</text>
      <text x="200" y="148" fill="#B84DFF">BEZIER RIG // 45°</text>
    </g>
  </g>
</svg>`;
}

/**
 * Generates one of 4 crisp circular gold-and-cyan tech-framed chibi anomaly portraits.
 * @param {number} index 0..3
 * @returns {string}
 */
export function getChibiAnomalySVG(index = 0) {
  const idx = ((Number(index) % 4) + 4) % 4;

  const variants = [
    {
      name: 'UI Overload',
      accent: '#2CE5D8',
      accentSoft: '#7BFFF6',
      backdropTop: '#24B9B3',
      backdropBot: '#136D70',
      hair: '#29222C',
      hairHi: '#4D4054',
      visor: '#2CE5D8',
      visorGlow: '#B7FFFA',
      eye: '#20B5AC',
      jacket: '#2DE0D4',
      jacketShade: '#199A96',
      trim: '#D9B675',
      headphone: '#D9B675',
      headphoneCore: '#2CE5D8',
      browStyle: 'M 81 94 L 99 98 M 121 98 L 139 94',
      mouth: 'M 103 137 Q 110 135 117 137',
      hairPath: 'M 64 102 C 62 66 84 42 114 44 C 138 44 156 64 156 100 L 146 86 L 138 96 L 128 74 L 116 94 L 106 72 L 94 96 L 84 78 L 74 96 Z'
    },
    {
      name: 'Vector Drift',
      accent: '#B84DFF',
      accentSoft: '#DFB0FF',
      backdropTop: '#A646F5',
      backdropBot: '#562196',
      hair: '#27202E',
      hairHi: '#5A4173',
      visor: '#B84DFF',
      visorGlow: '#E9C9FF',
      eye: '#9E54FF',
      jacket: '#35D5DF',
      jacketShade: '#1B8D9C',
      trim: '#D9B675',
      headphone: '#2CE5D8',
      headphoneCore: '#B84DFF',
      browStyle: 'M 80 93 L 101 99 M 119 99 L 140 93',
      mouth: 'M 102 138 Q 110 134 118 138',
      hairPath: 'M 63 102 C 60 66 82 40 112 42 C 142 42 158 64 156 100 L 145 84 L 132 95 L 122 72 L 106 94 L 96 74 L 84 95 L 74 82 Z'
    },
    {
      name: 'System Core',
      accent: '#D9B675',
      accentSoft: '#F6E2B3',
      backdropTop: '#24B9B3',
      backdropBot: '#185A69',
      hair: '#322938',
      hairHi: '#D9B675',
      visor: '#D9B675',
      visorGlow: '#FFF1C9',
      eye: '#D99344',
      jacket: '#B84DFF',
      jacketShade: '#7B2BB5',
      trim: '#D9B675',
      headphone: '#B84DFF',
      headphoneCore: '#D9B675',
      browStyle: 'M 80 95 L 100 97 M 120 97 L 140 95',
      mouth: 'M 103 136 Q 110 140 118 136',
      hairPath: 'M 64 102 C 62 64 84 42 110 42 C 138 42 158 64 156 102 L 146 82 L 134 94 L 118 70 L 104 92 L 90 74 L 76 94 Z'
    },
    {
      name: 'Grid Sentinel',
      accent: '#8EE858',
      accentSoft: '#D1FFAD',
      backdropTop: '#2A7C58',
      backdropBot: '#153F35',
      hair: '#1D2538',
      hairHi: '#8EE858',
      visor: '#8EE858',
      visorGlow: '#E2FFCA',
      eye: '#59C73A',
      jacket: '#232838',
      jacketShade: '#141722',
      trim: '#8EE858',
      headphone: '#1E2433',
      headphoneCore: '#8EE858',
      browStyle: 'M 80 94 L 99 98 M 121 98 L 140 94',
      mouth: 'M 104 137 Q 110 140 116 137',
      hairPath: 'M 64 102 C 60 66 86 42 112 42 C 140 42 158 64 156 102 L 148 86 L 136 96 L 126 70 L 112 92 L 100 72 L 86 96 L 74 82 Z'
    }
  ];

  const v = variants[idx];
  const uid = `chibi-${idx}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="100%" height="100%" role="img" aria-label="Chibi Anomaly Portrait: ${v.name}">
  <defs>
    <clipPath id="${uid}-clip">
      <circle cx="110" cy="110" r="76"/>
    </clipPath>
    <radialGradient id="${uid}-bg" cx="50%" cy="42%" r="60%">
      <stop offset="0%" stop-color="${v.backdropTop}"/>
      <stop offset="100%" stop-color="${v.backdropBot}"/>
    </radialGradient>
    <linearGradient id="${uid}-visor" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${v.visorGlow}" stop-opacity="0.7"/>
      <stop offset="50%" stop-color="${v.visor}" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="${v.accent}" stop-opacity="0.62"/>
    </linearGradient>
    <linearGradient id="${uid}-gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F2DBA4"/>
      <stop offset="50%" stop-color="#D9B675"/>
      <stop offset="100%" stop-color="#9E7B3B"/>
    </linearGradient>
  </defs>

  <!-- Outer Gold & Cyan Segmented Orbital Frame -->
  <circle cx="110" cy="110" r="99" fill="none" stroke="${v.accent}" stroke-width="1.6" stroke-dasharray="28 18" stroke-opacity="0.72"/>
  <circle cx="110" cy="110" r="92" fill="none" stroke="url(#${uid}-gold)" stroke-width="6"/>
  <circle cx="110" cy="110" r="95" fill="none" stroke="#1E1B18" stroke-width="1.6"/>
  <circle cx="110" cy="110" r="88" fill="none" stroke="#1E1B18" stroke-width="1.6"/>

  <!-- Cardinal Gold Bezel Notches -->
  <g fill="url(#${uid}-gold)" stroke="#1E1B18" stroke-width="1.3">
    <rect x="105" y="13" width="10" height="10" rx="1"/>
    <rect x="105" y="197" width="10" height="10" rx="1"/>
    <rect x="13" y="105" width="10" height="10" rx="1"/>
    <rect x="197" y="105" width="10" height="10" rx="1"/>
  </g>

  <!-- Circular Clipped Portrait Scene -->
  <g clip-path="url(#${uid}-clip)">
    <circle cx="110" cy="110" r="78" fill="url(#${uid}-bg)"/>
    <!-- Subtle Tech Grid inside Portrait -->
    <g stroke="#FFFFFF" stroke-opacity="0.12" stroke-width="0.9">
      <circle cx="110" cy="110" r="56" fill="none"/>
      <line x1="34" y1="110" x2="186" y2="110"/>
      <line x1="110" y1="34" x2="110" y2="186"/>
    </g>

    <!-- Chibi Tech Jacket & High Popped Collar -->
    <g stroke="#1E1B18" stroke-width="2.4" stroke-linejoin="round">
      <path d="M 52 192 L 68 152 L 90 144 L 130 144 L 152 152 L 168 192 Z" fill="${v.jacket}"/>
      <!-- Jacket Shading & Gold Epaulet Accents -->
      <path d="M 68 152 L 88 188 L 54 188 Z" fill="${v.jacketShade}" stroke="none"/>
      <path d="M 94 146 L 110 186 L 126 146 Z" fill="#181C28"/>
      <path d="M 98 148 L 110 176 L 122 148" fill="none" stroke="#F4F0E6" stroke-width="3.5"/>
      <rect x="65" y="156" width="14" height="6" rx="1" transform="rotate(-18 72 159)" fill="${v.trim}"/>
      <rect x="141" y="156" width="14" height="6" rx="1" transform="rotate(18 148 159)" fill="${v.trim}"/>
      <!-- Popped Left & Right Collars -->
      <path d="M 74 156 L 64 128 L 88 140 L 94 158 Z" fill="${v.jacket}"/>
      <path d="M 146 156 L 156 128 L 132 140 L 126 158 Z" fill="${v.jacket}"/>
    </g>

    <!-- Chibi Neck & Rounded Head -->
    <rect x="101" y="138" width="18" height="16" fill="#E6B89A" stroke="#1E1B18" stroke-width="2"/>
    <path d="M 72 94 C 72 64 90 52 110 52 C 130 52 148 64 148 94 C 148 124 132 145 110 145 C 88 145 72 124 72 94 Z" fill="#F6D5BD" stroke="#1E1B18" stroke-width="2.4"/>

    <!-- Chibi Eyes -->
    <g>
      <ellipse cx="91" cy="112" rx="10" ry="11" fill="#FFFFFF" stroke="#1E1B18" stroke-width="2"/>
      <ellipse cx="91" cy="113" rx="6.5" ry="8" fill="${v.eye}"/>
      <circle cx="91" cy="113" r="3.2" fill="#181B24"/>
      <circle cx="88" cy="109" r="2.2" fill="#FFFFFF"/>

      <ellipse cx="129" cy="112" rx="10" ry="11" fill="#FFFFFF" stroke="#1E1B18" stroke-width="2"/>
      <ellipse cx="129" cy="113" rx="6.5" ry="8" fill="${v.eye}"/>
      <circle cx="129" cy="113" r="3.2" fill="#181B24"/>
      <circle cx="126" cy="109" r="2.2" fill="#FFFFFF"/>

      <!-- Brows, Nose & Mouth -->
      <path d="${v.browStyle}" fill="none" stroke="#1E1B18" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="110" cy="124" r="1.3" fill="#B57E62"/>
      <path d="${v.mouth}" fill="none" stroke="#1E1B18" stroke-width="2.2" stroke-linecap="round"/>
    </g>

    <!-- Chibi Hair + Accent Streak -->
    <path d="${v.hairPath}" fill="${v.hair}" stroke="#1E1B18" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M 122 50 C 138 56 146 70 146 84 L 136 74 L 128 60 Z" fill="${v.hairHi}" opacity="0.85"/>

    <!-- Holographic AR Visor Across Eyes -->
    <g>
      <path d="M 71 99 C 71 95 75 93 80 93 L 140 93 C 145 93 149 95 149 99 L 147 121 C 147 125 142 128 136 128 L 118 128 L 110 122 L 102 128 L 84 128 C 78 128 73 125 73 121 Z" fill="url(#${uid}-visor)" stroke="#FFFFFF" stroke-width="1.6"/>
      <path d="M 72 99 L 148 99" stroke="${v.visorGlow}" stroke-width="1.2" opacity="0.85"/>
      <!-- Visor Specular Slash & Micro HUD Tick -->
      <polygon points="79,97 92,97 84,124 76,124" fill="#FFFFFF" opacity="0.24"/>
      <line x1="132" y1="103" x2="142" y2="103" stroke="#FFFFFF" stroke-width="1.5" opacity="0.75"/>
    </g>

    <!-- Cyber Headphones + Twin Antennae -->
    <g stroke="#1E1B18" stroke-width="2.2" stroke-linejoin="round">
      <!-- Headband -->
      <path d="M 65 98 C 65 52 155 52 155 98" fill="none" stroke="${v.headphone}" stroke-width="5.5"/>
      <path d="M 65 98 C 65 52 155 52 155 98" fill="none" stroke="#1E1B18" stroke-width="1.4"/>
      <!-- Left Ear Cup & Antenna -->
      <polygon points="56,66 62,62 66,94 58,96" fill="${v.headphone}"/>
      <rect x="55" y="92" width="16" height="32" rx="7" fill="${v.headphone}"/>
      <circle cx="63" cy="108" r="5" fill="${v.headphoneCore}"/>
      <!-- Right Ear Cup -->
      <rect x="149" y="92" width="16" height="32" rx="7" fill="${v.headphone}"/>
      <circle cx="157" cy="108" r="5" fill="${v.headphoneCore}"/>
    </g>
  </g>

  <!-- Crisp Inner Framing Ring on Top -->
  <circle cx="110" cy="110" r="76" fill="none" stroke="#1E1B18" stroke-width="2.4"/>
  <circle cx="110" cy="110" r="79" fill="none" stroke="${v.accent}" stroke-width="1.3" stroke-opacity="0.75"/>
</svg>`;
}

/**
 * Generates crisp schematic SVG diagrams for Bento Skillset Cards.
 * Supported types: 'safezone', 'bezier', 'hud-components', 'icon-grid', 'ux-flow', 'golden-ratio-button'.
 * @param {string} type
 * @returns {string}
 */
export function getBentoVectorIllustration(type) {
  switch (type) {
    case 'safezone':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" width="100%" height="100%" role="img" aria-label="HUD Safezone & Viewport Margin Blueprint">
  <rect x="4" y="4" width="352" height="192" rx="4" fill="#12141C" stroke="#363D4E" stroke-width="1.5"/>
  <!-- Shaded Bleed Margin -->
  <path d="M 4 4 H 356 V 196 H 4 Z M 28 24 V 176 H 332 V 24 Z" fill="#D9B675" fill-opacity="0.1" fill-rule="evenodd"/>
  <!-- Safezone Dashed Frame -->
  <rect x="28" y="24" width="304" height="152" fill="none" stroke="#2CE5D8" stroke-width="1.4" stroke-dasharray="6 4"/>
  <!-- Inner 12-Col Blueprint Guides -->
  <g fill="#2CE5D8" fill-opacity="0.06" stroke="#2CE5D8" stroke-opacity="0.18" stroke-width="0.8">
    <rect x="42" y="36" width="64" height="128"/>
    <rect x="114" y="36" width="132" height="128"/>
    <rect x="254" y="36" width="64" height="128"/>
  </g>
  <!-- Focal HUD Panel Inside Safe Area -->
  <polygon points="124,52 236,52 246,62 246,138 236,148 124,148 114,138 114,62" fill="#171A24" stroke="#D9B675" stroke-width="1.5"/>
  <rect x="132" y="72" width="96" height="8" rx="1" fill="#2CE5D8" fill-opacity="0.75"/>
  <rect x="132" y="88" width="72" height="5" rx="1" fill="#B8B0A2" fill-opacity="0.5"/>
  <rect x="132" y="98" width="84" height="5" rx="1" fill="#B8B0A2" fill-opacity="0.35"/>
  <rect x="132" y="116" width="42" height="14" rx="2" fill="#2CE5D8" fill-opacity="0.2" stroke="#2CE5D8" stroke-width="1"/>
  <!-- Corner Registration Marks -->
  <g stroke="#D9B675" stroke-width="2" fill="none">
    <path d="M 22 36 V 20 H 38"/>
    <path d="M 338 36 V 20 H 322"/>
    <path d="M 22 164 V 180 H 38"/>
    <path d="M 338 164 V 180 H 322"/>
  </g>
  <!-- Dimension Callouts -->
  <g font-family="'JetBrains Mono', monospace" font-size="9" fill="#D9B675">
    <text x="180" y="17" text-anchor="middle">SAFE ZONE // 92% VIEWPORT</text>
    <text x="336" y="102" transform="rotate(-90 336 102)" text-anchor="middle" fill="#2CE5D8">PAD 24px</text>
  </g>
</svg>`;

    case 'bezier':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" width="100%" height="100%" role="img" aria-label="Cubic Bezier Tangent & Anchor Geometry">
  <rect x="4" y="4" width="352" height="192" rx="4" fill="#12141C" stroke="#363D4E" stroke-width="1.5"/>
  <!-- Axis Grid -->
  <g stroke="#6E6559" stroke-opacity="0.22" stroke-width="0.8">
    <line x1="20" y1="100" x2="340" y2="100"/>
    <line x1="180" y1="20" x2="180" y2="180"/>
    <line x1="20" y1="50" x2="340" y2="50" stroke-dasharray="2 4"/>
    <line x1="20" y1="150" x2="340" y2="150" stroke-dasharray="2 4"/>
  </g>
  <!-- Tangent Handle Lines -->
  <g stroke="#D9B675" stroke-width="1.3" stroke-dasharray="4 3">
    <line x1="56" y1="152" x2="128" y2="42"/>
    <line x1="180" y1="100" x2="144" y2="158"/>
    <line x1="180" y1="100" x2="216" y2="42"/>
    <line x1="304" y1="48" x2="232" y2="158"/>
  </g>
  <!-- Secondary Ghost Curve -->
  <path d="M 56 152 C 102 152 258 48 304 48" fill="none" stroke="#B84DFF" stroke-width="1.5" stroke-opacity="0.55" stroke-dasharray="5 3"/>
  <!-- Primary Smooth Cubic Bezier S-Curve -->
  <path d="M 56 152 C 128 42 144 158 180 100 C 216 42 232 158 304 48" fill="none" stroke="#2CE5D8" stroke-width="3" stroke-linecap="round"/>
  <!-- Square Anchor Points -->
  <g fill="#12141C" stroke="#FFFFFF" stroke-width="2">
    <rect x="51" y="147" width="10" height="10"/>
    <rect x="175" y="95" width="10" height="10" stroke="#2CE5D8"/>
    <rect x="299" y="43" width="10" height="10"/>
  </g>
  <!-- Circular Control Knobs -->
  <g fill="#D9B675" stroke="#12141C" stroke-width="1.5">
    <circle cx="128" cy="42" r="4.5"/>
    <circle cx="144" cy="158" r="4.5"/>
    <circle cx="216" cy="42" r="4.5"/>
    <circle cx="232" cy="158" r="4.5"/>
  </g>
  <!-- Annotations -->
  <g font-family="'JetBrains Mono', monospace" font-size="9" fill="#B8B0A2">
    <text x="40" y="175" fill="#2CE5D8">P0 (56,152)</text>
    <text x="136" y="37" fill="#D9B675">C1</text>
    <text x="240" y="164" fill="#D9B675">C2</text>
    <text x="272" y="34" fill="#2CE5D8">κ = 0.552</text>
  </g>
</svg>`;

    case 'hud-components':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" width="100%" height="100%" role="img" aria-label="Atomic HUD Component Kit">
  <rect x="4" y="4" width="352" height="192" rx="4" fill="#12141C" stroke="#363D4E" stroke-width="1.5"/>
  <!-- Mini Chamfered Button -->
  <g transform="translate(26, 26)">
    <polygon points="10,0 130,0 142,18 130,36 10,36 -2,18" fill="#171A24" stroke="#D9B675" stroke-width="1.6"/>
    <polygon points="8,18 13,13 18,18 13,23" fill="#2CE5D8"/>
    <text x="70" y="22" text-anchor="middle" fill="#F4F0E6" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="11" letter-spacing="1.2">DEPLOY UI</text>
  </g>
  <!-- Telemetry Toggle Switch -->
  <g transform="translate(206, 29)">
    <rect x="0" y="0" width="64" height="30" rx="15" fill="#182B33" stroke="#2CE5D8" stroke-width="1.6"/>
    <circle cx="48" cy="15" r="10" fill="#2CE5D8"/>
    <text x="13" y="19" fill="#2CE5D8" font-family="'JetBrains Mono', monospace" font-size="9.5">ON</text>
  </g>
  <!-- Hex Status Node -->
  <g transform="translate(308, 44)">
    <polygon points="0,-20 18,-10 18,10 0,20 -18,10 -18,-10" fill="#122B30" stroke="#2CE5D8" stroke-width="2"/>
    <text x="0" y="4" text-anchor="middle" fill="#E8FFFD" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="12">III</text>
  </g>
  <!-- Segmented Progress Bar -->
  <g transform="translate(26, 92)">
    <text x="0" y="0" fill="#B8B0A2" font-family="'JetBrains Mono', monospace" font-size="9">SYSTEM SYNC // 78%</text>
    <rect x="0" y="10" width="308" height="16" rx="2" fill="#1A1F2D" stroke="#363D4E" stroke-width="1.2"/>
    <g fill="#2CE5D8">
      <rect x="5" y="13" width="32" height="10" rx="1"/>
      <rect x="42" y="13" width="32" height="10" rx="1"/>
      <rect x="79" y="13" width="32" height="10" rx="1"/>
      <rect x="116" y="13" width="32" height="10" rx="1"/>
      <rect x="153" y="13" width="32" height="10" rx="1"/>
      <rect x="190" y="13" width="32" height="10" rx="1"/>
    </g>
    <rect x="227" y="13" width="22" height="10" rx="1" fill="#D9B675"/>
  </g>
  <!-- Notched Data Chip -->
  <g transform="translate(26, 140)">
    <polygon points="10,0 298,0 308,10 308,34 298,44 10,44 0,34 0,10" fill="#171A24" stroke="#B84DFF" stroke-opacity="0.7" stroke-width="1.4"/>
    <circle cx="20" cy="22" r="5" fill="#8EE858"/>
    <text x="34" y="25" fill="#F4F0E6" font-family="'JetBrains Mono', monospace" font-size="10">TOKEN_STATUS: VERIFIED // 60 FPS</text>
    <text x="268" y="25" fill="#D9B675" font-family="'JetBrains Mono', monospace" font-size="10">v2.7</text>
  </g>
</svg>`;

    case 'icon-grid':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" width="100%" height="100%" role="img" aria-label="24x24 Optical Keyline Icon Grid">
  <rect x="4" y="4" width="352" height="192" rx="4" fill="#12141C" stroke="#363D4E" stroke-width="1.5"/>
  <!-- Zoomed 24x24 Square Canvas -->
  <g transform="translate(106, 20)">
    <rect x="0" y="0" width="148" height="148" fill="#171A24" stroke="#D9B675" stroke-opacity="0.55" stroke-width="1.2"/>
    <!-- 8x8 Pixel Keyline Sub-grid -->
    <g stroke="#6E6559" stroke-opacity="0.28" stroke-width="0.7">
      <line x1="18.5" y1="0" x2="18.5" y2="148"/>
      <line x1="37" y1="0" x2="37" y2="148"/>
      <line x1="55.5" y1="0" x2="55.5" y2="148"/>
      <line x1="74" y1="0" x2="74" y2="148"/>
      <line x1="92.5" y1="0" x2="92.5" y2="148"/>
      <line x1="111" y1="0" x2="111" y2="148"/>
      <line x1="129.5" y1="0" x2="129.5" y2="148"/>
      <line x1="0" y1="18.5" x2="148" y2="18.5"/>
      <line x1="0" y1="37" x2="148" y2="37"/>
      <line x1="0" y1="55.5" x2="148" y2="55.5"/>
      <line x1="0" y1="74" x2="148" y2="74"/>
      <line x1="0" y1="92.5" x2="148" y2="92.5"/>
      <line x1="0" y1="111" x2="148" y2="111"/>
      <line x1="0" y1="129.5" x2="148" y2="129.5"/>
    </g>
    <!-- Optical Keyline Circle & Orthogonal Diagonals -->
    <g stroke="#D9B675" stroke-opacity="0.45" stroke-width="1" fill="none">
      <circle cx="74" cy="74" r="55.5" stroke-dasharray="4 3"/>
      <circle cx="74" cy="74" r="37"/>
      <rect x="24" y="24" width="100" height="100" rx="10" stroke-dasharray="3 3"/>
      <line x1="0" y1="0" x2="148" y2="148"/>
      <line x1="148" y1="0" x2="0" y2="148"/>
    </g>
    <!-- Crisp Geometric Shield/Astrolabe Glyph on Grid -->
    <path d="M 74 22 L 118 42 V 82 C 118 106 98 122 74 130 C 50 122 30 106 30 82 V 42 Z" fill="#2CE5D8" fill-opacity="0.14" stroke="#2CE5D8" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="74,48 96,74 74,100 52,74" fill="none" stroke="#FFFFFF" stroke-width="2.2"/>
    <circle cx="74" cy="74" r="6" fill="#D9B675"/>
  </g>
  <text x="180" y="185" text-anchor="middle" fill="#D9B675" font-family="'JetBrains Mono', monospace" font-size="9.5">OPTICAL KEYLINE // 24×24 · 2px STROKE</text>
</svg>`;

    case 'ux-flow':
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" width="100%" height="100%" role="img" aria-label="UX State Machine & Conduit Flow Diagram">
  <rect x="4" y="4" width="352" height="192" rx="4" fill="#12141C" stroke="#363D4E" stroke-width="1.5"/>
  <!-- Connecting Orthogonal Fiber Splines -->
  <g fill="none" stroke-width="2">
    <path d="M 88 64 H 134" stroke="#2CE5D8"/>
    <path d="M 192 64 H 254" stroke="#2CE5D8"/>
    <path d="M 163 92 V 136 H 254" stroke="#D9B675" stroke-dasharray="4 3"/>
  </g>
  <!-- Node 1: ENTRY -->
  <g transform="translate(22, 44)">
    <polygon points="8,0 66,0 66,40 8,40 0,32 0,8" fill="#171A24" stroke="#2CE5D8" stroke-width="1.6"/>
    <text x="33" y="24" text-anchor="middle" fill="#F4F0E6" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="10.5">ENTRY</text>
  </g>
  <!-- Decision Diamond: VALIDATE -->
  <g transform="translate(163, 64)">
    <polygon points="0,-28 29,0 0,28 -29,0" fill="#1B2232" stroke="#D9B675" stroke-width="1.8"/>
    <text x="0" y="4" text-anchor="middle" fill="#D9B675" font-family="'JetBrains Mono', monospace" font-size="10">AUTH?</text>
  </g>
  <!-- Node 3: SYNTHESIS -->
  <g transform="translate(254, 44)">
    <polygon points="8,0 84,0 84,40 8,40 0,32 0,8" fill="#112E36" stroke="#2CE5D8" stroke-width="1.8"/>
    <text x="42" y="24" text-anchor="middle" fill="#2CE5D8" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="10.5">SYNTHESIS</text>
  </g>
  <!-- Node 4: FALLBACK / DEPLOY -->
  <g transform="translate(254, 116)">
    <polygon points="8,0 84,0 84,40 8,40 0,32 0,8" fill="#171A24" stroke="#8EE858" stroke-width="1.6"/>
    <text x="42" y="24" text-anchor="middle" fill="#8EE858" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="10.5">DEPLOY</text>
  </g>
  <!-- Telemetry Footer Tag -->
  <text x="24" y="176" fill="#B8B0A2" font-family="'JetBrains Mono', monospace" font-size="9">STATE TRANSITION LATENCY: 14ms · ZERO DEAD-ENDS</text>
</svg>`;

    case 'golden-ratio-button':
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" width="100%" height="100%" role="img" aria-label="Golden Ratio 1.618 Chamfered HUD Button Spacing Blueprint">
  <rect x="4" y="4" width="352" height="192" rx="4" fill="#12141C" stroke="#363D4E" stroke-width="1.5"/>
  <!-- Faint Golden Spiral Proportion Arcs -->
  <g fill="none" stroke="#D9B675" stroke-opacity="0.22" stroke-width="1">
    <rect x="46" y="28" width="268" height="144" stroke-dasharray="3 4"/>
    <line x1="212" y1="28" x2="212" y2="172"/>
    <path d="M 46 172 A 144 144 0 0 1 190 28" stroke="#2CE5D8" stroke-opacity="0.32"/>
    <path d="M 212 28 A 102 102 0 0 1 314 130" stroke="#D9B675" stroke-opacity="0.38"/>
  </g>

  <!-- Outer 74 px Bounding Height Guide -->
  <g stroke="#2CE5D8" stroke-width="1.1">
    <line x1="68" y1="63" x2="292" y2="63" stroke-dasharray="3 3" stroke-opacity="0.6"/>
    <line x1="68" y1="137" x2="292" y2="137" stroke-dasharray="3 3" stroke-opacity="0.6"/>
    <!-- Left Vertical Dimension Bracket (74 px) -->
    <line x1="56" y1="63" x2="56" y2="137"/>
    <line x1="50" y1="63" x2="62" y2="63"/>
    <line x1="50" y1="137" x2="62" y2="137"/>
  </g>
  <rect x="14" y="90" width="46" height="20" rx="2" fill="#182730" stroke="#2CE5D8" stroke-width="1"/>
  <text x="37" y="103" text-anchor="middle" fill="#2CE5D8" font-family="'JetBrains Mono', monospace" font-weight="500" font-size="9.5">74 px</text>

  <!-- Chamfered HUD Button Specimen (64 px height core) -->
  <g transform="translate(76, 68)">
    <!-- Outer Gold Chevron Brackets -->
    <path d="M 14 -3 L 0 -3 L -12 32 L 0 67 L 14 67" fill="none" stroke="#D9B675" stroke-width="2.2"/>
    <path d="M 194 -3 L 208 -3 L 220 32 L 208 67 L 194 67" fill="none" stroke="#D9B675" stroke-width="2.2"/>
    <!-- Main Hexagonal Button Body (height: 64px) -->
    <polygon points="18,0 190,0 212,32 190,64 18,64 -4,32" fill="#1A202E" stroke="#D9B675" stroke-width="1.6"/>
    <!-- Inner 40 px Core Action Band -->
    <rect x="26" y="12" width="156" height="40" fill="none" stroke="#2CE5D8" stroke-opacity="0.45" stroke-dasharray="2 2"/>
    <!-- Diamond Side Studs -->
    <polygon points="12,32 16,27 20,32 16,37" fill="#2CE5D8"/>
    <polygon points="188,32 192,27 196,32 192,37" fill="#2CE5D8"/>
    <text x="104" y="36.5" text-anchor="middle" fill="#F4F0E6" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="13" letter-spacing="1.6">INITIATE CORE</text>
  </g>

  <!-- Right-Side Core Height (64 px) & Inner Safe Core (40 px) Callouts -->
  <g stroke="#D9B675" stroke-width="1.1">
    <line x1="296" y1="68" x2="296" y2="132"/>
    <line x1="290" y1="68" x2="302" y2="68"/>
    <line x1="290" y1="132" x2="302" y2="132"/>
  </g>
  <rect x="303" y="90" width="44" height="20" rx="2" fill="#252017" stroke="#D9B675" stroke-width="1"/>
  <text x="325" y="103" text-anchor="middle" fill="#D9B675" font-family="'JetBrains Mono', monospace" font-weight="500" font-size="9.5">64 px</text>

  <!-- Bottom 40 px Inner Zone & 1.618 Golden Ratio Badges -->
  <g stroke="#2CE5D8" stroke-width="1.1">
    <line x1="102" y1="154" x2="258" y2="154"/>
    <line x1="102" y1="148" x2="102" y2="160"/>
    <line x1="258" y1="148" x2="258" y2="160"/>
  </g>
  <rect x="114" y="164" width="54" height="19" rx="2" fill="#182730" stroke="#2CE5D8" stroke-width="1"/>
  <text x="141" y="177" text-anchor="middle" fill="#2CE5D8" font-family="'JetBrains Mono', monospace" font-weight="500" font-size="9">40 px</text>

  <rect x="182" y="164" width="66" height="19" rx="2" fill="#252017" stroke="#D9B675" stroke-width="1"/>
  <text x="215" y="177" text-anchor="middle" fill="#D9B675" font-family="'JetBrains Mono', monospace" font-weight="500" font-size="9">φ 1.618</text>

  <!-- Top Header Annotation -->
  <text x="180" y="21" text-anchor="middle" fill="#B8B0A2" font-family="'JetBrains Mono', monospace" font-size="9">GOLDEN RATIO PROPORTION // 1.618 HUD SPEC</text>
</svg>`;
  }
}
