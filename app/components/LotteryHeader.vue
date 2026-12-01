<template>
  <header class="hero-header">
    <!-- Atmospheric backdrop: aurora glow, rays and gold light trails -->
    <div class="hero-bg" aria-hidden="true">
      <div class="hero-aurora"></div>
      <div class="hero-rays"></div>
      <svg class="hero-streaks" viewBox="0 0 1100 320" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="heroStreakHalo" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <filter id="heroStreakSoft" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="1.1" />
          </filter>
        </defs>

        <!-- Wide warm halo -->
        <g fill="none" stroke="#ff9a00" stroke-linecap="round" opacity="0.24" filter="url(#heroStreakHalo)">
          <path d="M -40 300 C 80 286 148 250 226 204 C 288 168 334 148 380 138" stroke-width="12" />
          <path d="M -20 324 C 110 306 188 264 260 218 C 306 188 348 164 392 152" stroke-width="7" />
          <path d="M 1140 300 C 1020 286 952 250 874 204 C 812 168 766 148 720 138" stroke-width="12" />
          <path d="M 1120 324 C 990 306 912 264 840 218 C 794 188 752 164 708 152" stroke-width="7" />
        </g>

        <!-- Gold body of the light trails -->
        <g fill="none" stroke-linecap="round" filter="url(#heroStreakSoft)">
          <path
            d="M -40 300 C 80 286 148 250 226 204 C 288 168 334 148 380 138"
            stroke="#ffb52e"
            stroke-width="3"
            opacity="0.9"
          />
          <path
            d="M -20 324 C 110 306 188 264 260 218 C 306 188 348 164 392 152"
            stroke="#ffc54a"
            stroke-width="1.5"
            opacity="0.85"
          />
          <path
            d="M 1140 300 C 1020 286 952 250 874 204 C 812 168 766 148 720 138"
            stroke="#ffb52e"
            stroke-width="3"
            opacity="0.9"
          />
          <path
            d="M 1120 324 C 990 306 912 264 840 218 C 794 188 752 164 708 152"
            stroke="#ffc54a"
            stroke-width="1.5"
            opacity="0.85"
          />
        </g>

        <!-- Thin hot core -->
        <g fill="none" stroke="#fff0b0" stroke-linecap="round" opacity="0.85">
          <path d="M 40 290 C 120 276 180 244 240 208 C 292 176 334 154 372 142" stroke-width="0.9" />
          <path d="M 1060 290 C 980 276 920 244 860 208 C 808 176 766 154 728 142" stroke-width="0.9" />
        </g>

        <g fill="#ffe9a8">
          <circle cx="304" cy="112" r="1.8" opacity="0.9" />
          <circle cx="352" cy="76" r="1.2" opacity="0.7" />
          <circle cx="790" cy="98" r="1.7" opacity="0.85" />
          <circle cx="830" cy="146" r="1.2" opacity="0.65" />
        </g>
      </svg>
    </div>

    <!-- Left floating lottery balls -->
    <div class="ball-cluster ball-left" aria-hidden="true">
      <!-- Small red/white star ball peeking from behind -->
      <svg class="lottery-ball ball-small" viewBox="0 0 100 100">
        <defs>
          <clipPath id="smallBallClip"><circle cx="50" cy="50" r="47" /></clipPath>
          <radialGradient id="smallShade" cx="32%" cy="28%" r="78%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.42)" />
            <stop offset="50%" stop-color="rgba(255,255,255,0)" />
            <stop offset="100%" stop-color="rgba(0,0,0,0.45)" />
          </radialGradient>
        </defs>
        <g clip-path="url(#smallBallClip)">
          <rect x="0" y="0" width="100" height="100" fill="#f7f3ea" />
          <rect x="0" y="8" width="100" height="9" fill="#d91e2a" />
          <rect x="0" y="28" width="100" height="9" fill="#d91e2a" />
          <rect x="0" y="48" width="100" height="9" fill="#d91e2a" />
          <rect x="0" y="68" width="100" height="9" fill="#d91e2a" />
          <rect x="0" y="88" width="100" height="9" fill="#d91e2a" />
          <rect x="0" y="0" width="46" height="46" fill="#0a3161" />
          <g fill="#fff">
            <circle cx="12" cy="12" r="2.4" />
            <circle cx="26" cy="12" r="2.4" />
            <circle cx="38" cy="12" r="2.4" />
            <circle cx="19" cy="24" r="2.4" />
            <circle cx="33" cy="24" r="2.4" />
            <circle cx="12" cy="36" r="2.4" />
            <circle cx="26" cy="36" r="2.4" />
            <circle cx="38" cy="36" r="2.4" />
          </g>
        </g>
        <circle cx="50" cy="50" r="47" fill="url(#smallShade)" />
      </svg>

      <!-- Back blue ball with the big white stars -->
      <svg class="lottery-ball ball-stars" viewBox="0 0 120 120">
        <defs>
          <clipPath id="starsBallClip"><circle cx="60" cy="60" r="57" /></clipPath>
          <radialGradient id="starsBase" cx="30%" cy="24%" r="82%">
            <stop offset="0%" stop-color="#3c86f4" />
            <stop offset="42%" stop-color="#1553cf" />
            <stop offset="78%" stop-color="#0a2c8b" />
            <stop offset="100%" stop-color="#04134a" />
          </radialGradient>
          <radialGradient id="starsShade" cx="34%" cy="26%" r="80%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.5)" />
            <stop offset="40%" stop-color="rgba(255,255,255,0)" />
            <stop offset="100%" stop-color="rgba(0,0,0,0.5)" />
          </radialGradient>
          <path
            id="heroStar"
            d="M0,-9 L2.3,-3.1 L8.6,-2.6 L4,1.4 L5.4,7.5 L0,4.1 L-5.4,7.5 L-4,1.4 L-8.6,-2.6 L-2.3,-3.1 Z"
            fill="#ffffff"
          />
        </defs>
        <g clip-path="url(#starsBallClip)">
          <rect x="0" y="0" width="120" height="120" fill="url(#starsBase)" />
          <g opacity="0.95">
            <use href="#heroStar" x="40" y="34" transform="rotate(-16 40 34)" />
            <use href="#heroStar" x="82" y="62" transform="scale(0.72) translate(32 22)" />
            <use href="#heroStar" x="34" y="86" transform="scale(0.6) translate(24 62)" />
          </g>
          <path d="M-10 74 C 26 50 84 40 132 44" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="10" />
        </g>
        <circle cx="60" cy="60" r="57" fill="url(#starsShade)" />
        <ellipse cx="42" cy="31" rx="19" ry="10" transform="rotate(-26 42 31)" fill="rgba(255,255,255,0.42)" />
      </svg>

      <!-- Front US flag ball -->
      <svg class="lottery-ball ball-us" viewBox="0 0 120 120">
        <defs>
          <clipPath id="usBallClip"><circle cx="60" cy="60" r="56" /></clipPath>
          <radialGradient id="usShade" cx="32%" cy="26%" r="80%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.45)" />
            <stop offset="42%" stop-color="rgba(255,255,255,0)" />
            <stop offset="100%" stop-color="rgba(0,0,0,0.46)" />
          </radialGradient>
          <radialGradient id="usRim" cx="50%" cy="50%" r="50%">
            <stop offset="80%" stop-color="rgba(255,180,70,0)" />
            <stop offset="96%" stop-color="rgba(255,196,90,0.45)" />
            <stop offset="100%" stop-color="rgba(255,225,150,0.65)" />
          </radialGradient>
          <filter id="usBlur"><feGaussianBlur stdDeviation="1.8" /></filter>
          <path
            id="usFlagStar"
            d="M0 -5.5 L1.352 -1.861 L5.23 -1.7 L2.187 0.711 L3.23 4.45 L0 2.3 L-3.23 4.45 L-2.187 0.711 L-5.23 -1.7 L-1.352 -1.861 Z"
            fill="#ffffff"
          />
        </defs>
        <g clip-path="url(#usBallClip)" transform="rotate(-18 60 60)">
          <rect x="-10" y="-10" width="140" height="140" fill="#f8f5ee" />
          <g fill="#d91e2a">
            <rect x="-10" y="4" width="140" height="11" />
            <rect x="-10" y="26" width="140" height="11" />
            <rect x="-10" y="48" width="140" height="11" />
            <rect x="-10" y="70" width="140" height="11" />
            <rect x="-10" y="92" width="140" height="11" />
            <rect x="-10" y="114" width="140" height="11" />
          </g>
          <rect x="-10" y="-10" width="70" height="60" fill="#0a3161" />
          <g>
            <use href="#usFlagStar" x="12" y="16" />
            <use href="#usFlagStar" x="26" y="16" />
            <use href="#usFlagStar" x="40" y="16" />
            <use href="#usFlagStar" x="54" y="16" />
            <use href="#usFlagStar" x="19" y="28" />
            <use href="#usFlagStar" x="33" y="28" />
            <use href="#usFlagStar" x="47" y="28" />
            <use href="#usFlagStar" x="12" y="40" />
            <use href="#usFlagStar" x="26" y="40" />
            <use href="#usFlagStar" x="40" y="40" />
            <use href="#usFlagStar" x="54" y="40" />
          </g>
        </g>
        <circle cx="60" cy="60" r="56" fill="url(#usShade)" />
        <circle cx="60" cy="60" r="55" fill="url(#usRim)" />
        <ellipse cx="40" cy="28" rx="21" ry="10" transform="rotate(-30 40 28)" fill="rgba(255,255,255,0.5)" filter="url(#usBlur)" />
        <ellipse cx="43" cy="31" rx="12" ry="5" transform="rotate(-30 43 31)" fill="rgba(255,255,255,0.5)" />
      </svg>

      <span class="ball-flare ball-flare-left"></span>
    </div>

    <!-- Right floating Australian flag ball -->
    <div class="ball-cluster ball-right" aria-hidden="true">
      <span class="ball-flare ball-flare-right"></span>
      <svg class="lottery-ball ball-au" viewBox="0 0 120 120">
        <defs>
          <clipPath id="auBallClip"><circle cx="60" cy="60" r="56" /></clipPath>
          <radialGradient id="auBase" cx="30%" cy="24%" r="82%">
            <stop offset="0%" stop-color="#2f62d8" />
            <stop offset="45%" stop-color="#123f9e" />
            <stop offset="80%" stop-color="#082567" />
            <stop offset="100%" stop-color="#03113f" />
          </radialGradient>
          <radialGradient id="auShade" cx="32%" cy="26%" r="80%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.42)" />
            <stop offset="46%" stop-color="rgba(255,255,255,0)" />
            <stop offset="100%" stop-color="rgba(0,0,0,0.5)" />
          </radialGradient>
          <radialGradient id="auRim" cx="50%" cy="50%" r="50%">
            <stop offset="82%" stop-color="rgba(255,170,50,0)" />
            <stop offset="95%" stop-color="rgba(255,190,80,0.4)" />
            <stop offset="100%" stop-color="rgba(255,232,170,0.7)" />
          </radialGradient>
          <filter id="auBlur"><feGaussianBlur stdDeviation="2.2" /></filter>
        </defs>
        <g clip-path="url(#auBallClip)" transform="rotate(8 60 60)">
          <rect x="-10" y="-10" width="140" height="140" fill="url(#auBase)" />
          <g transform="translate(-8,-6) rotate(-4 40 34)">
            <rect x="4" y="4" width="64" height="58" fill="#012169" />
            <path d="M4 4 L68 62 M68 4 L4 62" stroke="#ffffff" stroke-width="10" />
            <path d="M4 4 L68 62 M68 4 L4 62" stroke="#c8102e" stroke-width="5" />
            <path d="M36 4 L36 62 M4 33 L68 33" stroke="#ffffff" stroke-width="14" />
            <path d="M36 4 L36 62 M4 33 L68 33" stroke="#c8102e" stroke-width="8" />
          </g>
          <g fill="#ffffff">
            <path d="M24,78 L28,89 L40,90 L31,97 L34,109 L24,102 L14,109 L17,97 L8,90 L20,89 Z" />
            <path d="M52,76 L54,81 L60,81 L56,85 L57,90 L52,87 L47,90 L48,85 L44,81 L50,81 Z" transform="scale(0.82) translate(15 18)" />
            <path d="M90,52 L92,57 L98,57 L94,61 L96,66 L90,63 L85,66 L86,61 L82,57 L88,57 Z" />
            <path d="M104,78 L106,83 L111,83 L107,86 L109,91 L104,88 L99,91 L101,86 L97,83 L102,83 Z" />
            <path d="M84,98 L86,102 L91,102 L87,105 L89,110 L84,107 L80,110 L81,105 L77,102 L82,102 Z" />
            <path d="M68,30 L70,34 L74,34 L71,37 L72,41 L68,39 L64,41 L65,37 L62,34 L66,34 Z" />
          </g>
        </g>
        <circle cx="60" cy="60" r="56" fill="url(#auShade)" />
        <circle cx="60" cy="60" r="55" fill="url(#auRim)" />
        <ellipse cx="41" cy="29" rx="20" ry="9" transform="rotate(-28 41 29)" fill="rgba(255,255,255,0.27)" filter="url(#auBlur)" />
      </svg>
    </div>

    <!-- Center hero content -->
    <div class="hero-center">
      <!-- Top gold-bordered pill -->
      <div class="exclusive-pill">
        <svg class="sparkle sparkle-left-main" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 0 C12.9 7.4 16.6 11.1 24 12 C16.6 12.9 12.9 16.6 12 24 C11.1 16.6 7.4 12.9 0 12 C7.4 11.1 11.1 7.4 12 0 Z"
          />
        </svg>
        <svg class="sparkle sparkle-left-small" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 0 C12.9 7.4 16.6 11.1 24 12 C16.6 12.9 12.9 16.6 12 24 C11.1 16.6 7.4 12.9 0 12 C7.4 11.1 11.1 7.4 12 0 Z"
          />
        </svg>
        <span class="pill-text">EXCLUSIVE LOTTERY OFFER</span>
        <svg class="sparkle sparkle-right-main" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 0 C12.9 7.4 16.6 11.1 24 12 C16.6 12.9 12.9 16.6 12 24 C11.1 16.6 7.4 12.9 0 12 C7.4 11.1 11.1 7.4 12 0 Z"
          />
        </svg>
      </div>

      <!-- Red 3D ribbon -->
      <div class="ribbon-wrap">
        <svg class="ribbon-bg" viewBox="0 0 800 112" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="ribbonRed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ff2a16" />
              <stop offset="10%" stop-color="#f10c05" />
              <stop offset="52%" stop-color="#d40202" />
              <stop offset="86%" stop-color="#b10000" />
              <stop offset="100%" stop-color="#870000" />
            </linearGradient>
            <linearGradient id="ribbonTail" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#c00606" />
              <stop offset="55%" stop-color="#8b0000" />
              <stop offset="100%" stop-color="#5c0000" />
            </linearGradient>
            <linearGradient id="ribbonGloss" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.3" />
              <stop offset="55%" stop-color="#ffffff" stop-opacity="0.02" />
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
            </linearGradient>
            <filter id="ribbonShadow" x="-10%" y="-20%" width="120%" height="160%">
              <feDropShadow dx="0" dy="7" stdDeviation="6" flood-color="#00103a" flood-opacity="0.55" />
            </filter>
          </defs>
          <g filter="url(#ribbonShadow)">
            <path d="M 14 36 L 80 29 L 80 97 L 55 111 L 64 87 L 12 79 Z" fill="url(#ribbonTail)" />
            <path d="M 786 36 L 720 29 L 720 97 L 745 111 L 736 87 L 788 79 Z" fill="url(#ribbonTail)" />
          </g>
          <path
            d="M 4 23 C 150 11 290 2 400 2 C 510 2 650 11 796 23 L 796 88 C 652 94 540 84 400 84 C 260 84 148 94 4 88 Z"
            fill="url(#ribbonRed)"
          />
          <path
            d="M 4 23 C 150 11 290 2 400 2 C 510 2 650 11 796 23 L 796 46 C 650 36 540 30 400 30 C 260 30 150 36 4 46 Z"
            fill="url(#ribbonGloss)"
          />
          <path
            d="M 5 23 C 150 11 290 2.6 400 2.6 C 510 2.6 650 11 795 23"
            fill="none"
            stroke="#ff8a75"
            stroke-width="2.4"
            opacity="0.55"
          />
          <path
            d="M 5 87 C 148 92.6 260 83 400 83 C 540 83 652 92.6 795 87"
            fill="none"
            stroke="#5e0000"
            stroke-width="3"
            opacity="0.55"
          />
        </svg>

        <span class="ribbon-label">
          <span class="ribbon-text ribbon-text-fill">
            <span class="rt-gold">BUY ONE,</span>
            <span class="rt-white">GET ONE FREE!</span>
          </span>
        </span>
      </div>

      <!-- Gold-framed price plaque -->
      <div class="price-plaque">
        <svg class="plaque-bg" viewBox="0 0 480 78" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="plaqueFrame" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fff7c4" />
              <stop offset="13%" stop-color="#f8d45f" />
              <stop offset="40%" stop-color="#d9a015" />
              <stop offset="61%" stop-color="#f4cf62" />
              <stop offset="83%" stop-color="#c98f0c" />
              <stop offset="100%" stop-color="#8a5c08" />
            </linearGradient>
            <linearGradient id="plaqueCream" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fffdf4" />
              <stop offset="48%" stop-color="#fdf6e2" />
              <stop offset="100%" stop-color="#f6e8c6" />
            </linearGradient>
            <radialGradient id="plaqueGlow" cx="50%" cy="24%" r="78%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
              <stop offset="55%" stop-color="#ffffff" stop-opacity="0.25" />
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
            </radialGradient>
            <filter id="plaqueShadow" x="-8%" y="-20%" width="116%" height="160%">
              <feDropShadow dx="0" dy="5" stdDeviation="4.5" flood-color="#001038" flood-opacity="0.55" />
            </filter>
          </defs>
          <g filter="url(#plaqueShadow)">
            <rect x="1.5" y="1.5" width="477" height="75" rx="17.5" fill="url(#plaqueFrame)" stroke="#7a5108" stroke-width="1.6" />
          </g>
          <rect x="7" y="7" width="466" height="64" rx="12" fill="url(#plaqueCream)" />
          <rect x="7" y="7" width="466" height="64" rx="12" fill="url(#plaqueGlow)" />
          <rect x="8.6" y="8.6" width="462.8" height="60.8" rx="10.5" fill="none" stroke="#d9a72c" stroke-width="1.3" />
          <rect x="5.8" y="5.8" width="468.4" height="66.4" rx="13.4" fill="none" stroke="#fff4c2" stroke-width="1.2" opacity="0.9" />
        </svg>
        <div class="plaque-content">
          <span class="plaque-text">2 Entries for Only</span>
          <span class="plaque-price">£10</span>
        </div>
      </div>

      <!-- Subheadline -->
      <div class="sub-headline">
        <svg class="swoosh swoosh-left" viewBox="0 0 66 22" aria-hidden="true">
          <defs>
            <linearGradient id="swooshLeft" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stop-color="#d80b0b" stop-opacity="0.15" />
              <stop offset="40%" stop-color="#e01414" stop-opacity="0.9" />
              <stop offset="100%" stop-color="#ff3a2a" />
            </linearGradient>
          </defs>
          <path d="M2 19 C 18 17.5 40 11 63 3.5" />
        </svg>
        <span class="sub-text">Double Your Chances!</span>
        <svg class="swoosh swoosh-right" viewBox="0 0 66 22" aria-hidden="true">
          <defs>
            <linearGradient id="swooshRight" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stop-color="#d80b0b" stop-opacity="0.15" />
              <stop offset="40%" stop-color="#e01414" stop-opacity="0.9" />
              <stop offset="100%" stop-color="#ff3a2a" />
            </linearGradient>
          </defs>
          <path d="M64 19 C 48 17.5 26 11 3 3.5" />
        </svg>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hero-header {
  position: relative;
  width: 100%;
  max-width: 820px;
  padding: 6px 16px 16px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  z-index: 2;
}

/* ---------- Atmospheric background ---------- */
.hero-bg {
  position: absolute;
  top: -40px;
  left: 50%;
  width: 100vw;
  height: 360px;
  transform: translateX(-50%);
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 68%, transparent 98%);
  mask-image: linear-gradient(180deg, #000 0%, #000 68%, transparent 98%);
}

.hero-aurora {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 20% 22% at 50% 66%, rgba(205, 236, 255, 0.85) 0%, rgba(152, 208, 255, 0.42) 42%, rgba(70, 140, 255, 0.06) 66%, transparent 78%),
    radial-gradient(ellipse 24% 18% at 50% 43%, rgba(255, 226, 140, 0.4) 0%, rgba(255, 186, 60, 0.14) 50%, transparent 74%),
    radial-gradient(circle 120px at 23% 46%, rgba(255, 182, 48, 0.32) 0%, transparent 72%),
    radial-gradient(circle 120px at 77% 46%, rgba(255, 182, 48, 0.3) 0%, transparent 72%),
    radial-gradient(ellipse 20% 44% at 3% 72%, rgba(28, 116, 245, 0.4) 0%, transparent 72%),
    radial-gradient(ellipse 20% 44% at 97% 72%, rgba(28, 116, 245, 0.36) 0%, transparent 72%),
    radial-gradient(ellipse 17% 34% at 5% 52%, rgba(255, 168, 38, 0.28) 0%, transparent 72%),
    radial-gradient(ellipse 17% 34% at 95% 52%, rgba(255, 168, 38, 0.26) 0%, transparent 72%),
    radial-gradient(ellipse 38% 42% at 0% 0%, rgba(26, 86, 200, 0.3) 0%, transparent 70%),
    radial-gradient(ellipse 38% 42% at 100% 0%, rgba(26, 86, 200, 0.26) 0%, transparent 70%);
}

.hero-rays {
  position: absolute;
  left: 50%;
  top: 44%;
  width: 1100px;
  height: 1100px;
  transform: translate(-50%, -50%);
  background: repeating-conic-gradient(
    from 196deg at 50% 50%,
    rgba(255, 200, 90, 0.24) 0deg 0.8deg,
    transparent 0.8deg 9deg
  );
  -webkit-mask-image: radial-gradient(ellipse 38% 27% at 50% 50%, #000 6%, rgba(0, 0, 0, 0.35) 45%, transparent 72%);
  mask-image: radial-gradient(ellipse 38% 27% at 50% 50%, #000 6%, rgba(0, 0, 0, 0.35) 45%, transparent 72%);
  opacity: 0.2;
}

.hero-streaks {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* ---------- Center stack ---------- */
.hero-center {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.hero-center::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 152px;
  width: min(460px, 66%);
  height: 116px;
  transform: translateX(-50%);
  background: radial-gradient(ellipse at 50% 50%, rgba(210, 240, 255, 0.85) 0%, rgba(140, 200, 255, 0.32) 48%, transparent 74%);
  filter: blur(11px);
  z-index: -1;
  pointer-events: none;
}

/* ---------- Exclusive pill ---------- */
.exclusive-pill {
  position: relative;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 37px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1.5px solid #f6d267;
  background:
    radial-gradient(ellipse 70% 120% at 50% 0%, rgba(74, 150, 255, 0.55) 0%, rgba(20, 70, 170, 0) 68%),
    linear-gradient(180deg, #1450a8 0%, #0a2f7d 42%, #051c55 100%);
  box-shadow:
    0 0 0 1px rgba(92, 55, 0, 0.45),
    0 3px 0 rgba(0, 16, 48, 0.45),
    0 8px 18px rgba(0, 0, 0, 0.5),
    0 0 16px rgba(246, 210, 103, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    inset 0 -7px 12px rgba(0, 8, 40, 0.55);
  margin-bottom: 10px;
}

.pill-text {
  font-family: 'Barlow Condensed', 'Arial Narrow', 'Segoe UI', sans-serif;
  font-size: 25.5px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.125em;
  text-transform: uppercase;
  color: #ffffff;
  white-space: nowrap;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7), 0 0 12px rgba(120, 180, 255, 0.35);
}

.sparkle {
  position: absolute;
  fill: #ffe27a;
  filter: drop-shadow(0 0 5px rgba(255, 214, 90, 0.95)) drop-shadow(0 0 12px rgba(255, 180, 40, 0.55));
  z-index: 7;
}

.sparkle-left-main {
  width: 28px;
  height: 28px;
  left: -31px;
  top: 50%;
  transform: translateY(-50%);
}

.sparkle-left-small {
  width: 15px;
  height: 15px;
  left: -59px;
  top: 68%;
  transform: translateY(-50%);
  opacity: 0.9;
}

.sparkle-right-main {
  width: 26px;
  height: 26px;
  right: -29px;
  top: 46%;
  transform: translateY(-50%);
}

/* ---------- Ribbon ---------- */
.ribbon-wrap {
  position: relative;
  z-index: 3;
  width: 575px;
  height: 80px;
  margin-top: 0;
}

.ribbon-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.ribbon-label {
  position: absolute;
  left: 0;
  right: 0;
  top: 40%;
  display: flex;
  justify-content: center;
  transform: translateY(-50%);
  z-index: 2;
}

.ribbon-text {
  display: flex;
  gap: 0.22em;
  align-items: baseline;
  font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;
  font-size: 37px;
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0.015em;
  text-transform: uppercase;
  white-space: nowrap;
}

.ribbon-text-fill {
  position: relative;
  z-index: 1;
  gap: 0.22em;
  filter: drop-shadow(0 2px 2px rgba(70, 0, 0, 0.28));
}

.rt-gold {
  background-image: linear-gradient(180deg, #ffeaa3 0%, #ffd35c 48%, #eaa71c 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.rt-white {
  color: #fff8e8;
}

/* ---------- Price plaque ---------- */
.price-plaque {
  position: relative;
  z-index: 5;
  width: 465px;
  height: 60px;
  margin-top: -26px;
}

.plaque-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.plaque-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  height: 100%;
  padding: 0 28px;
  transform: translateY(-1px);
}

.plaque-text {
  font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;
  font-style: italic;
  font-weight: 900;
  font-size: 33.5px;
  line-height: 1;
  letter-spacing: 0.015em;
  color: #0a0a0d;
  white-space: nowrap;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.55);
}

.plaque-price {
  font-family: 'Roboto Condensed', 'Arial Narrow', 'Segoe UI', Arial, sans-serif;
  font-style: normal;
  font-weight: 900;
  font-size: 44px;
  line-height: 1;
  color: #d20a0a;
  white-space: nowrap;
  text-shadow: 0 2px 0 rgba(120, 0, 0, 0.28);
  transform: translateY(1px);
}

/* ---------- Sub-headline ---------- */
.sub-headline {
  position: relative;
  z-index: 6;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: -2px;
}

.sub-text {
  font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;
  font-style: italic;
  font-weight: 900;
  font-size: 28px;
  line-height: 1.2;
  letter-spacing: 0.005em;
  color: #172257;
  white-space: nowrap;
  text-shadow:
    0 0 10px rgba(214, 236, 255, 0.95),
    0 0 22px rgba(170, 212, 255, 0.6),
    0 1px 0 rgba(255, 255, 255, 0.35);
}

.swoosh {
  width: 64px;
  height: 22px;
  fill: none;
  stroke: url(#swooshLeft);
  stroke-width: 4.5;
  stroke-linecap: round;
  overflow: visible;
  filter: drop-shadow(0 0 5px rgba(255, 70, 40, 0.35));
}

.swoosh-right {
  stroke: url(#swooshRight);
}

/* ---------- Balls ---------- */
.ball-cluster {
  position: absolute;
  pointer-events: none;
  z-index: 2;
}

.ball-left {
  left: -14px;
  top: 3px;
  width: 190px;
  height: 180px;
}

.ball-right {
  right: 18px;
  top: 2px;
  width: 140px;
  height: 150px;
}

.lottery-ball {
  position: absolute;
  filter: drop-shadow(0 12px 18px rgba(0, 0, 0, 0.5));
}

.ball-us {
  width: 114px;
  height: 114px;
  left: 8px;
  top: 20px;
  z-index: 3;
}

.ball-stars {
  width: 92px;
  height: 92px;
  left: 52px;
  top: 4px;
  z-index: 2;
}

.ball-small {
  width: 50px;
  height: 50px;
  left: 64px;
  top: 80px;
  z-index: 1;
}

.ball-au {
  width: 124px;
  height: 124px;
  right: 0;
  top: 0;
  z-index: 2;
}

.ball-flare {
  position: absolute;
  border-radius: 50%;
  filter: blur(14px);
  z-index: 0;
}

.ball-flare-left {
  width: 160px;
  height: 120px;
  left: 20px;
  top: 90px;
  background: radial-gradient(ellipse at center, rgba(255, 190, 70, 0.5) 0%, rgba(255, 150, 30, 0.16) 48%, transparent 72%);
}

.ball-flare-right {
  width: 150px;
  height: 120px;
  right: 10px;
  bottom: 4px;
  background: radial-gradient(ellipse at center, rgba(255, 190, 70, 0.42) 0%, rgba(255, 150, 30, 0.13) 48%, transparent 72%);
}

/* ---------- Responsive ---------- */
@media (max-width: 780px) {
  .hero-header {
    padding: 6px 12px 12px;
  }

  .exclusive-pill {
    height: clamp(30px, 4.9vw, 37px);
    padding: 0 clamp(12px, 2.4vw, 18px);
  }

  .pill-text {
    font-size: clamp(18px, 3.4vw, 25.5px);
    letter-spacing: 0.1em;
  }

  .sparkle-left-main,
  .sparkle-right-main {
    width: clamp(18px, 3.7vw, 28px);
    height: clamp(18px, 3.7vw, 28px);
  }

  .sparkle-left-main {
    left: clamp(-28px, -4.2vw, -16px);
  }

  .sparkle-left-small {
    display: none;
  }

  .sparkle-right-main {
    right: clamp(-27px, -4vw, -15px);
  }

  .ribbon-wrap {
    width: calc((100vw - 28px) * 0.7646);
    height: calc((100vw - 28px) * 0.1064);
  }

  .ribbon-text {
    font-size: clamp(19px, calc((100vw - 28px) * 0.0492), 37px);
    letter-spacing: 0.01em;
  }

  .price-plaque {
    width: calc((100vw - 28px) * 0.6184);
    height: max(40px, calc((100vw - 28px) * 0.0798));
    margin-top: calc((100vw - 28px) * -0.0346);
  }

  .plaque-content {
    gap: clamp(5px, 1.6vw, 12px);
    padding: 0 clamp(12px, 3.2vw, 24px);
  }

  .plaque-text {
    font-size: clamp(16px, calc((100vw - 28px) * 0.0445), 33.5px);
  }

  .plaque-price {
    font-size: clamp(24px, calc((100vw - 28px) * 0.0585), 44px);
  }

  .sub-headline {
    gap: clamp(7px, 2.1vw, 16px);
    margin-top: -1px;
  }

  .sub-text {
    font-size: clamp(15px, calc((100vw - 28px) * 0.0372), 28px);
  }

  .swoosh {
    width: clamp(26px, calc((100vw - 28px) * 0.0851), 64px);
    height: auto;
  }

  .ball-left,
  .ball-right {
    transform: scale(0.82);
  }

  .ball-left {
    transform-origin: left top;
    left: -2vw;
    top: 0;
  }

  .ball-right {
    transform-origin: right top;
    right: 2vw;
    top: 0;
  }
}

@media (max-width: 560px) {
  .hero-header {
    padding-bottom: 10px;
  }

  .hero-center::before {
    display: none;
  }

  .ribbon-label {
    top: 40%;
  }

  .ribbon-text {
    font-size: 25px;
    letter-spacing: 0.01em;
  }

  .exclusive-pill {
    height: 28px;
    padding: 0 12px;
    margin-bottom: 8px;
  }

  .pill-text {
    font-size: 17px;
    letter-spacing: 0.09em;
  }

  .ribbon-wrap {
    width: 88vw;
    height: 50px;
  }

  .price-plaque {
    width: 82vw;
    height: 48px;
    margin-top: -8px;
  }

  .plaque-content {
    gap: 6px;
    padding: 0 14px;
  }

  .plaque-text {
    font-size: 19px;
  }

  .plaque-price {
    font-size: 30px;
  }

  .sub-text {
    font-size: 17px;
  }

  .swoosh {
    width: 26px;
  }

  .sub-headline {
    gap: 6px;
  }

  .ball-left,
  .ball-right {
    opacity: 0.55;
    transform: scale(0.45);
  }

  .ball-left {
    left: -3vw;
    top: 0;
  }

  .ball-right {
    right: 3vw;
  }

  .sparkle-left-main,
  .sparkle-right-main {
    display: none;
  }
}

@media (max-width: 370px) {
  .ribbon-text {
    font-size: 21px;
  }

  .plaque-text {
    font-size: 17px;
  }

  .plaque-price {
    font-size: 28px;
  }
}</style>


