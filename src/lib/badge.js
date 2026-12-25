// GitHub serves README images as sandboxed <img>, so the SVG cannot load
// external fonts or assets. Everything here is self-contained, and each style
// uses a font stack that ships with common operating systems.
const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const SERIF = "Georgia, 'Times New Roman', Times, serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace";
const DISPLAY = "'Arial Black', 'Helvetica Neue', Impact, Haettenschweiler, sans-serif";
const VERDANA = "Verdana, Geneva, 'DejaVu Sans', sans-serif";
const ROUNDED = "ui-rounded, 'SF Pro Rounded', 'Nunito', 'Segoe UI', Helvetica, sans-serif";

const EYE = "M1 7C3.5 2.8 6.5 1 10 1s6.5 1.8 9 6c-2.5 4.2-5.5 6-9 6s-6.5-1.8-9-6Z";

const NO_MOTION = "@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }";

// the eye closes, opens, then stays open for about four seconds; wrap only the
// eye shapes in .blink, since a CSS transform replaces a transform attribute
const BLINK = `.blink { transform-box: fill-box; transform-origin: center; animation: blink 4.6s ease-in-out infinite; }
    @keyframes blink { 0%, 90%, 100% { transform: scaleY(1); } 94% { transform: scaleY(0.08); } }`;

function svg(width, height, value, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Profile views: ${value}">
  <title>Profile views: ${value}</title>
${body}
</svg>`;
}

// shrink long numbers so they stay inside a fixed-size card
const fit = (max, room, value) => Math.min(max, Math.floor(room / value.length));

const ACCENT = `<linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#38bdf8"/>
      <stop offset="0.5" stop-color="#818cf8"/>
      <stop offset="1" stop-color="#e879f9"/>
    </linearGradient>`;

// ---- 1. Aurora: the original card -----------------------------------------

function aurora(value) {
  const size = fit(46, 340, value);
  return svg(240, 110, value, `  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#161b2e"/>
      <stop offset="1" stop-color="#0b0f1a"/>
    </linearGradient>
    ${ACCENT}
    <radialGradient id="glow">
      <stop offset="0" stop-color="#818cf8" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#818cf8" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="card"><rect x="1" y="1" width="238" height="108" rx="17"/></clipPath>
  </defs>
  <style>
    text { font-family: ${SANS}; }
    .pulse { animation: pulse 2s ease-in-out infinite; }
    @keyframes pulse { 50% { opacity: 0.25; } }
    ${BLINK}
    ${NO_MOTION}
  </style>
  <rect x="1" y="1" width="238" height="108" rx="17" fill="url(#bg)"/>
  <circle cx="210" cy="105" r="90" fill="url(#glow)" clip-path="url(#card)"/>
  <rect x="1" y="1" width="238" height="108" rx="17" fill="none" stroke="url(#accent)" stroke-width="1.5" stroke-opacity="0.75"/>
  <g transform="translate(20 20)" fill="none" stroke="url(#accent)" stroke-width="1.7" stroke-linejoin="round">
    <g class="blink">
      <path d="${EYE}"/>
      <circle cx="10" cy="7" r="2.8"/>
    </g>
  </g>
  <text x="47" y="31" font-size="11" font-weight="600" letter-spacing="2.2" fill="#94a3b8">PROFILE VIEWS</text>
  <circle class="pulse" cx="216" cy="27" r="3.5" fill="#34d399"/>
  <text x="20" y="87" font-size="${size}" font-weight="800" letter-spacing="-0.5" fill="#f8fafc">${value}</text>`);
}

// ---- 2. Flat: a compact two-part label, sits in a row of other badges ------

function flat(value) {
  const labelW = 48;
  const valueW = 12 + Math.ceil(value.length * 7);
  const w = labelW + valueW;
  return svg(w, 20, value, `  <defs>
    <linearGradient id="shine" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".12"/>
      <stop offset="1" stop-opacity=".12"/>
    </linearGradient>
    <linearGradient id="val" x1="0" x2="1">
      <stop offset="0" stop-color="#7c3aed"/>
      <stop offset="1" stop-color="#db2777"/>
    </linearGradient>
    <clipPath id="r"><rect width="${w}" height="20" rx="4"/></clipPath>
  </defs>
  <g clip-path="url(#r)">
    <rect width="${labelW}" height="20" fill="#30363d"/>
    <rect x="${labelW}" width="${valueW}" height="20" fill="url(#val)"/>
    <rect width="${w}" height="20" fill="url(#shine)"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="${VERDANA}" font-size="11">
    <text x="${labelW / 2}" y="15" fill="#010101" fill-opacity=".3">views</text>
    <text x="${labelW / 2}" y="14">views</text>
    <text x="${labelW + valueW / 2}" y="15" fill="#010101" fill-opacity=".3">${value}</text>
    <text x="${labelW + valueW / 2}" y="14" font-weight="bold">${value}</text>
  </g>`);
}

// ---- 3. Pill: a rounded capsule with an eye icon ---------------------------

function pill(value) {
  const valueW = Math.ceil(value.length * 9);
  const w = 40 + valueW + 6 + 38 + 14;
  return svg(w, 36, value, `  <defs>${ACCENT}</defs>
  <style>
    ${BLINK}
    ${NO_MOTION}
  </style>
  <rect x="0.75" y="0.75" width="${w - 1.5}" height="34.5" rx="17.25" fill="#0d1117" stroke="url(#accent)" stroke-width="1.5"/>
  <circle cx="19" cy="18" r="12" fill="url(#accent)"/>
  <g transform="translate(12.5 14)" fill="none" stroke="#0d1117" stroke-width="1.8" stroke-linejoin="round">
    <g class="blink">
      <path d="${EYE}" transform="scale(0.65)"/>
      <circle cx="6.5" cy="4.55" r="1.6"/>
    </g>
  </g>
  <text x="40" y="23.5" font-family="${ROUNDED}" font-size="15" fill="#f0f6fc">
    <tspan font-weight="700">${value}</tspan><tspan dx="6" font-size="12" fill="#8b949e">views</tspan>
  </text>`);
}

// ---- 4. Minimal: light card, thin numerals, tiny bar chart ----------------

function minimal(value) {
  const size = fit(28, 250, value);
  const bars = [8, 12, 10, 16, 22]
    .map((h, i) => `<rect x="${158 + i * 7}" y="${46 - h}" width="4" height="${h}" rx="1.5" fill="#6366f1" fill-opacity="${0.35 + i * 0.16}"/>`)
    .join("");
  return svg(200, 64, value, `  <rect x="0.5" y="0.5" width="199" height="63" rx="12" fill="#ffffff" stroke="#e5e7eb"/>
  <text x="16" y="23" font-family="${SANS}" font-size="9.5" font-weight="600" letter-spacing="1.6" fill="#6b7280">PROFILE VIEWS</text>
  <text x="15" y="51" font-family="${SANS}" font-size="${size}" font-weight="300" letter-spacing="-0.5" fill="#111827">${value}</text>
  ${bars}`);
}

// ---- 5. Terminal: a little shell window with a blinking cursor ------------

function terminal(value) {
  const cursorX = 20 + (value.length + 2) * 12;
  return svg(320, 96, value, `  <style>
    .cursor { animation: blink 1.1s steps(1) infinite; }
    @keyframes blink { 50% { opacity: 0; } }
    ${NO_MOTION}
  </style>
  <rect width="320" height="96" rx="10" fill="#0b0e14"/>
  <path d="M0 10a10 10 0 0 1 10-10h300a10 10 0 0 1 10 10v16H0Z" fill="#1c212b"/>
  <circle cx="16" cy="13" r="4.5" fill="#ff5f57"/>
  <circle cx="31" cy="13" r="4.5" fill="#febc2e"/>
  <circle cx="46" cy="13" r="4.5" fill="#28c840"/>
  <text x="160" y="17" text-anchor="middle" font-family="${MONO}" font-size="10" fill="#6e7681">~/profile</text>
  <text x="20" y="49" font-family="${MONO}" font-size="12" fill="#c9d1d9"><tspan fill="#7ee787">➜</tspan> <tspan fill="#79c0ff">~</tspan> views --count</text>
  <text x="20" y="78" font-family="${MONO}" font-size="20" font-weight="700" fill="#e6edf3"><tspan fill="#7ee787">›</tspan> ${value}</text>
  <rect class="cursor" x="${cursorX}" y="62" width="10" height="20" fill="#7ee787"/>`);
}

// ---- 6. Editorial: newspaper paper and a classic serif --------------------

function editorial(value) {
  const size = fit(46, 380, value);
  return svg(260, 130, value, `  <rect width="260" height="130" rx="4" fill="#f6f1e7"/>
  <rect x="7" y="7" width="246" height="116" fill="none" stroke="#1c1917" stroke-width="0.8"/>
  <rect x="10" y="10" width="240" height="110" fill="none" stroke="#1c1917" stroke-width="0.4"/>
  <text x="130" y="34" text-anchor="middle" font-family="${SERIF}" font-size="14" font-style="italic" fill="#44403c">The Profile Gazette</text>
  <line x1="24" y1="44" x2="236" y2="44" stroke="#1c1917" stroke-width="0.6"/>
  <text x="130" y="${88 + (46 - size) / 3}" text-anchor="middle" font-family="${SERIF}" font-size="${size}" fill="#1c1917">${value}</text>
  <text x="130" y="110" text-anchor="middle" font-family="${SERIF}" font-size="8.5" letter-spacing="2.6" fill="#57534e">VISITORS TO DATE</text>`);
}

// ---- 7. Neon: glowing tubes on a night sign --------------------------------

function neon(value) {
  const size = fit(46, 330, value);
  return svg(300, 110, value, `  <defs>
    <filter id="glow" x="-30%" y="-60%" width="160%" height="220%">
      <feGaussianBlur stdDeviation="3" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <style>
    .flicker { animation: flicker 5s linear infinite; }
    @keyframes flicker { 0%, 18%, 22%, 62%, 64%, 100% { opacity: 1; } 20%, 63% { opacity: 0.35; } }
    ${NO_MOTION}
  </style>
  <rect width="300" height="110" rx="14" fill="#0a0014"/>
  <rect x="8" y="8" width="284" height="94" rx="10" fill="none" stroke="#ff2bd6" stroke-width="1.6" filter="url(#glow)"/>
  <text class="flicker" x="150" y="35" text-anchor="middle" font-family="${DISPLAY}" font-size="12" letter-spacing="7" fill="#ff7ae6" filter="url(#glow)">PROFILE VIEWS</text>
  <text x="150" y="${80 - (46 - size) / 3}" text-anchor="middle" font-family="${DISPLAY}" font-size="${size}" fill="#c9fdff" stroke="#22f3ff" stroke-width="1" filter="url(#glow)">${value}</text>`);
}

// ---- 8. Odometer: split-flap digits, one per cell -------------------------

function odometer(value, count) {
  const digits = String(Math.max(0, Math.floor(count))).padStart(6, "0");
  const first = digits.search(/[1-9]/);
  const lead = first === -1 ? digits.length : first; // padding zeros stay still
  const cell = 30;
  const gap = 5;
  const H = 42;
  const w = 32 + digits.length * (cell + gap) - gap;
  const rolls = new Set();
  const cells = [...digits]
    .map((d, i) => {
      const x = 16 + i * (cell + gap);
      // each real digit rolls up from 0; a 0 rolls a full turn back to 0
      const k = i < lead ? 0 : Number(d) === 0 ? 10 : Number(d);
      if (k) rolls.add(k);
      const strip = Array.from(
        { length: k + 1 },
        (_, n) => `<text x="${cell / 2}" y="${31 + n * H}" text-anchor="middle" font-family="${MONO}" font-size="26" font-weight="700" fill="#fafafa">${n % 10}</text>`,
      ).join("");
      return `<g transform="translate(${x} 30)">
    <rect width="${cell}" height="${H}" rx="5" fill="url(#flap)"/>
    <g clip-path="url(#window)"><g${k ? ` class="r${k}" style="animation-delay:${(i * 0.12).toFixed(2)}s"` : ""}>${strip}</g></g>
    <rect y="20.5" width="${cell}" height="1.2" fill="#09090b"/>
  </g>`;
    })
    .join("\n  ");
  // the resting state is the final position, so the count is right without motion
  const css = [...rolls]
    .map(
      (k) => `.r${k} { transform: translateY(-${k * H}px); animation: r${k} 9s cubic-bezier(0.25, 0.8, 0.25, 1) infinite backwards; }
    @keyframes r${k} { 0% { transform: translateY(0); } 28%, 100% { transform: translateY(-${k * H}px); } }`,
    )
    .join("\n    ");
  return svg(w, 86, value, `  <defs>
    <linearGradient id="flap" x2="0" y2="1">
      <stop offset="0" stop-color="#3f3f46"/>
      <stop offset="0.5" stop-color="#27272a"/>
      <stop offset="0.5" stop-color="#1f1f23"/>
      <stop offset="1" stop-color="#2e2e33"/>
    </linearGradient>
    <clipPath id="window"><rect width="${cell}" height="${H}" rx="5"/></clipPath>
  </defs>
  <style>
    ${css}
    ${NO_MOTION}
  </style>
  <rect width="${w}" height="86" rx="10" fill="#18181b"/>
  <circle cx="20" cy="16" r="3" fill="#f59e0b"/>
  <text x="29" y="19.5" font-family="${MONO}" font-size="10" letter-spacing="2" fill="#a1a1aa">PROFILE VIEWS</text>
  ${cells}`);
}

// ---- 9. Ring: a round seal with a spinning dashed orbit -------------------

function ring(value) {
  const size = fit(30, 190, value);
  return svg(150, 150, value, `  <defs>
    ${ACCENT}
    <radialGradient id="core" cx="0.5" cy="0.35" r="0.7">
      <stop offset="0" stop-color="#1e1b4b"/>
      <stop offset="1" stop-color="#0b0f1a"/>
    </radialGradient>
  </defs>
  <style>
    .spin { transform-origin: 75px 75px; animation: spin 14s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    ${NO_MOTION}
  </style>
  <circle cx="75" cy="75" r="74" fill="url(#core)"/>
  <circle cx="75" cy="75" r="62" fill="none" stroke="#1e293b" stroke-width="5"/>
  <circle class="spin" cx="75" cy="75" r="62" fill="none" stroke="url(#accent)" stroke-width="5" stroke-linecap="round" stroke-dasharray="120 40 40 190"/>
  <g transform="translate(65 40)" fill="none" stroke="url(#accent)" stroke-width="1.7" stroke-linejoin="round">
    <path d="${EYE}"/>
    <circle cx="10" cy="7" r="2.8"/>
  </g>
  <text x="75" y="${90 - (30 - size) / 4}" text-anchor="middle" font-family="${ROUNDED}" font-size="${size}" font-weight="800" fill="#f8fafc">${value}</text>
  <text x="75" y="109" text-anchor="middle" font-family="${SANS}" font-size="8.5" font-weight="600" letter-spacing="3" fill="#94a3b8">VIEWS</text>`);
}

// ---- 10. Banner: a wide hero strip with a sparkline -----------------------

function banner(value) {
  const size = fit(68, 600, value);
  // a periodic wave (one hump up, one down every 260px), drawn wider than the
  // card so sliding it left by one period loops without a seam
  const wave = (y, amp) => {
    let d = `M-260 ${y}`;
    for (let x = -260; x < 780; x += 260) d += ` Q${x + 65} ${y - 2 * amp} ${x + 130} ${y} T${x + 260} ${y}`;
    return d;
  };
  const front = wave(134, 10);
  const back = wave(126, 8);
  return svg(520, 160, value, `  <defs>
    ${ACCENT}
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1e1b4b"/>
      <stop offset="0.55" stop-color="#0b0f1a"/>
      <stop offset="1" stop-color="#2e1065"/>
    </linearGradient>
    <linearGradient id="area" x2="0" y2="1">
      <stop offset="0" stop-color="#818cf8" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#818cf8" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="line" x1="0" x2="1">
      <stop offset="0" stop-color="#38bdf8"/>
      <stop offset="0.25" stop-color="#818cf8"/>
      <stop offset="0.5" stop-color="#e879f9"/>
      <stop offset="0.75" stop-color="#818cf8"/>
      <stop offset="1" stop-color="#38bdf8"/>
    </linearGradient>
    <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="#ffffff" fill-opacity="0.08"/>
    </pattern>
    <clipPath id="card"><rect width="520" height="160" rx="20"/></clipPath>
  </defs>
  <style>
    text { font-family: ${SANS}; }
    .pulse { animation: pulse 2s ease-in-out infinite; }
    @keyframes pulse { 50% { opacity: 0.25; } }
    .wave { animation: wave 6s linear infinite; }
    .wave-back { animation: wave 10s linear infinite; }
    @keyframes wave { to { transform: translateX(-260px); } }
    ${NO_MOTION}
  </style>
  <g clip-path="url(#card)">
    <rect width="520" height="160" fill="url(#bg)"/>
    <rect x="300" width="220" height="160" fill="url(#dots)"/>
    <g class="wave-back" opacity="0.55">
      <path d="${back} L780 160 L-260 160Z" fill="url(#area)"/>
      <path d="${back}" fill="none" stroke="#818cf8" stroke-opacity="0.6" stroke-width="1.5"/>
    </g>
    <g class="wave">
      <path d="${front} L780 160 L-260 160Z" fill="url(#area)"/>
      <path d="${front}" fill="none" stroke="url(#line)" stroke-width="2.5"/>
    </g>
  </g>
  <rect x="0.75" y="0.75" width="518.5" height="158.5" rx="19.5" fill="none" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1.5"/>
  <g transform="translate(32 30)" fill="none" stroke="url(#accent)" stroke-width="1.7" stroke-linejoin="round">
    <path d="${EYE}"/>
    <circle cx="10" cy="7" r="2.8"/>
  </g>
  <text x="60" y="41" font-size="12" font-weight="600" letter-spacing="3" fill="#a5b4fc">PROFILE VIEWS</text>
  <rect x="428" y="24" width="64" height="24" rx="12" fill="#052e16" stroke="#34d399" stroke-opacity="0.5"/>
  <circle class="pulse" cx="444" cy="36" r="4" fill="#34d399"/>
  <text x="454" y="40.5" font-size="11" font-weight="700" letter-spacing="1.5" fill="#6ee7b7">LIVE</text>
  <text x="30" y="${112 - (68 - size) / 3}" font-size="${size}" font-weight="800" letter-spacing="-1.5" fill="#f8fafc">${value}</text>`);
}

const SLAB = "Rockwell, 'Roboto Slab', 'Courier New', serif";

// ---- 11. Glass: a frosted card over soft colour blobs ---------------------

function glass(value) {
  const size = fit(40, 300, value);
  // a 10px margin leaves room for the glow that runs around the card
  const card = `x="10" y="10" width="260" height="110" rx="20"`;
  const spinner = `<rect class="spin" x="-80" y="-110" width="440" height="350" fill="url(#ring)"/>`;
  return svg(280, 130, value, `  <defs>
    <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="glow" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
    <linearGradient id="ring" x1="0" x2="1">
      <stop offset="0" stop-color="#f472b6"/>
      <stop offset="0.35" stop-color="#38bdf8"/>
      <stop offset="0.65" stop-color="#a78bfa"/>
      <stop offset="1" stop-color="#fb923c"/>
    </linearGradient>
    <clipPath id="card"><rect ${card}/></clipPath>
    <mask id="edge" maskUnits="userSpaceOnUse" x="0" y="0" width="280" height="130"><rect ${card} fill="none" stroke="#fff" stroke-width="2.5"/></mask>
    <mask id="halo" maskUnits="userSpaceOnUse" x="0" y="0" width="280" height="130"><rect ${card} fill="none" stroke="#fff" stroke-width="8"/></mask>
  </defs>
  <style>
    .spin { transform-origin: 140px 65px; animation: spin 5s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .b1 { animation: d1 7s ease-in-out infinite alternate; }
    .b2 { animation: d2 9s ease-in-out infinite alternate; }
    .b3 { animation: d3 8s ease-in-out infinite alternate; }
    @keyframes d1 { to { transform: translate(40px, 20px); } }
    @keyframes d2 { to { transform: translate(-50px, 25px); } }
    @keyframes d3 { to { transform: translate(-30px, -30px); } }
    ${NO_MOTION}
  </style>
  <g filter="url(#glow)" opacity="0.8"><g mask="url(#halo)">${spinner}</g></g>
  <g clip-path="url(#card)">
    <rect ${card} fill="#1e1b4b"/>
    <g filter="url(#blur)">
      <circle class="b1" cx="50" cy="30" r="46" fill="#f472b6"/>
      <circle class="b2" cx="230" cy="40" r="44" fill="#38bdf8"/>
      <circle class="b3" cx="160" cy="120" r="50" fill="#fb923c"/>
    </g>
    <rect x="22" y="22" width="236" height="86" rx="14" fill="#ffffff" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.45"/>
  </g>
  <g mask="url(#edge)">${spinner}</g>
  <text x="38" y="48" font-family="${SANS}" font-size="12" font-weight="600" fill="#ffffff" fill-opacity="0.85">Profile views</text>
  <text x="37" y="${90 - (40 - size) / 3}" font-family="${SANS}" font-size="${size}" font-weight="700" letter-spacing="-1" fill="#ffffff">${value}</text>`);
}

// ---- 12. Retro: synthwave sunset with a striped sun -----------------------

function retro(value) {
  const size = fit(42, 230, value);
  const stripes = [56, 63, 69, 74].map((y, i) => `<rect x="180" y="${y}" width="100" height="${1.5 + i}" fill="#2b0f54"/>`).join("");
  const rays = [-120, -60, 0, 60, 120, 180, 240, 300, 360, 420]
    .map((x) => `<line x1="${150 + (x - 150) * 0.25}" y1="80" x2="${x}" y2="120"/>`)
    .join("");
  // horizontal floor lines that scroll toward the viewer, one gap per loop
  const rows = [0, 1, 2, 3, 4, 5].map((k) => `<line x1="0" y1="${80 + k * 8}" x2="300" y2="${80 + k * 8}"/>`).join("");
  const stars = [
    [120, 16, 0], [150, 34, 0.8], [175, 12, 1.6], [262, 18, 0.4], [288, 40, 1.2], [140, 52, 2], [205, 26, 2.4],
  ]
    .map(([x, y, d]) => `<circle class="star" style="animation-delay:-${d}s" cx="${x}" cy="${y}" r="1.1" fill="#fff"/>`)
    .join("");
  return svg(300, 120, value, `  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop offset="0" stop-color="#2b0f54"/>
      <stop offset="1" stop-color="#ab1f65"/>
    </linearGradient>
    <linearGradient id="sun" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe259"/>
      <stop offset="1" stop-color="#ff4e8a"/>
    </linearGradient>
    <linearGradient id="chrome" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.5" stop-color="#a5f3fc"/>
      <stop offset="0.52" stop-color="#7c3aed"/>
      <stop offset="1" stop-color="#f0abfc"/>
    </linearGradient>
    <filter id="haze" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
    <clipPath id="card"><rect width="300" height="120" rx="14"/></clipPath>
    <clipPath id="ground"><rect y="80" width="300" height="40"/></clipPath>
  </defs>
  <style>
    .rows { animation: rows 0.9s linear infinite; }
    @keyframes rows { to { transform: translateY(8px); } }
    .star { animation: twinkle 2.8s ease-in-out infinite; }
    @keyframes twinkle { 50% { opacity: 0.15; } }
    .haze { animation: haze 3s ease-in-out infinite; }
    @keyframes haze { 50% { opacity: 0.35; } }
    ${NO_MOTION}
  </style>
  <g clip-path="url(#card)">
    <rect width="300" height="120" fill="url(#sky)"/>
    ${stars}
    <circle class="haze" cx="230" cy="80" r="44" fill="#ff4e8a" opacity="0.7" filter="url(#haze)"/>
    <circle cx="230" cy="80" r="40" fill="url(#sun)"/>
    ${stripes}
    <rect y="80" width="300" height="40" fill="#160733"/>
    <g stroke="#ff2bd6" stroke-opacity="0.7" stroke-width="1">
      ${rays}
      <g clip-path="url(#ground)"><g class="rows">${rows}</g></g>
    </g>
  </g>
  <text x="20" y="28" font-family="${DISPLAY}" font-size="10" letter-spacing="4" fill="#67e8f9">PROFILE VIEWS</text>
  <text x="18" y="70" font-family="${DISPLAY}" font-size="${size}" font-style="italic" fill="url(#chrome)" stroke="#ff2bd6" stroke-width="0.8">${value}</text>`);
}

// ---- 13. Pixel: an 8-bit card with a hand-drawn bitmap font ---------------

const PIXEL_FONT = {
  0: ["111", "101", "101", "101", "111"],
  1: ["010", "110", "010", "010", "111"],
  2: ["111", "001", "111", "100", "111"],
  3: ["111", "001", "111", "001", "111"],
  4: ["101", "101", "111", "001", "001"],
  5: ["111", "100", "111", "001", "111"],
  6: ["111", "100", "111", "101", "111"],
  7: ["111", "001", "001", "010", "010"],
  8: ["111", "101", "111", "101", "111"],
  9: ["111", "101", "111", "001", "111"],
  ",": ["0", "0", "0", "1", "1"],
  V: ["101", "101", "101", "101", "010"],
  I: ["111", "010", "010", "010", "111"],
  E: ["111", "100", "110", "100", "111"],
  W: ["10001", "10001", "10101", "10101", "01010"],
  S: ["111", "100", "111", "001", "111"],
};

// returns rects for a string drawn in the bitmap font, and its width
function pixelText(text, x0, y0, px, fill) {
  let x = x0;
  const rects = [];
  for (const ch of text) {
    const rows = PIXEL_FONT[ch];
    if (!rows) continue;
    rows.forEach((row, r) =>
      [...row].forEach((on, c) => {
        if (on === "1") rects.push(`<rect x="${x + c * px}" y="${y0 + r * px}" width="${px}" height="${px}" fill="${fill}"/>`);
      }),
    );
    x += (rows[0].length + 1) * px;
  }
  return { svg: rects.join(""), width: x - x0 - px };
}

function pixel(value) {
  const px = 6;
  const measure = pixelText(value, 0, 0, px, "").width;
  const w = Math.max(150, measure + 48);
  const h = 96;
  const label = pixelText("VIEWS", 24, 18, 3, "#94b0c2");
  const shadow = pixelText(value, 24 + px / 2, 44 + px / 2, px, "#b13e53");
  const digits = pixelText(value, 24, 44, px, "#ffcd75");
  return svg(w, h, value, `  <style>
    .dot { animation: flash 1s steps(1) infinite; }
    @keyframes flash { 50% { opacity: 0; } }
    ${NO_MOTION}
  </style>
  <rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="#1a1c2c"/>
  <g fill="#566c86">
    <rect x="6" y="0" width="${w - 12}" height="6"/><rect x="6" y="${h - 6}" width="${w - 12}" height="6"/>
    <rect x="0" y="6" width="6" height="${h - 12}"/><rect x="${w - 6}" y="6" width="6" height="${h - 12}"/>
  </g>
  <rect class="dot" x="${w - 30}" y="18" width="6" height="6" fill="#38b764"/>
  ${label.svg}
  ${shadow.svg}
  ${digits.svg}`);
}

// ---- 14. Receipt: a till slip with a zigzag tear and a barcode ------------

function receipt(value) {
  const w = 210;
  const h = 176;
  let zig = `M0 0H${w}V${h - 8}`;
  for (let x = w; x > 0; x -= 10) zig += `L${x - 5} ${h}L${x - 10} ${h - 8}`;
  zig += "Z";
  const bars = [2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1];
  let bx = 40;
  const barcode = bars
    .map((bw, i) => {
      const r = i % 2 === 0 ? `<rect x="${bx}" y="138" width="${bw}" height="18" fill="#27272a"/>` : "";
      bx += bw + 1;
      return r;
    })
    .join("");
  return svg(w, h, value, `  <path d="${zig}" fill="#fbfaf5"/>
  <g font-family="${MONO}" fill="#27272a">
    <text x="${w / 2}" y="24" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="2">PROFILE RECEIPT</text>
    <text x="${w / 2}" y="38" text-anchor="middle" font-size="8" fill="#71717a">#0001 · OPEN 24/7</text>
    <line x1="14" y1="48" x2="${w - 14}" y2="48" stroke="#a1a1aa" stroke-dasharray="3 3"/>
    <text x="14" y="66" font-size="10">VISITORS</text><text x="${w - 14}" y="66" text-anchor="end" font-size="10">${value}</text>
    <text x="14" y="80" font-size="10" fill="#71717a">SIGN-UP FEE</text><text x="${w - 14}" y="80" text-anchor="end" font-size="10" fill="#71717a">0.00</text>
    <line x1="14" y1="90" x2="${w - 14}" y2="90" stroke="#a1a1aa" stroke-dasharray="3 3"/>
    <text x="14" y="112" font-size="12" font-weight="700">TOTAL VIEWS</text>
    <text x="${w - 14}" y="112" text-anchor="end" font-size="${fit(15, 120, value)}" font-weight="700">${value}</text>
    <text x="${w / 2}" y="130" text-anchor="middle" font-size="7.5" fill="#71717a">THANK YOU FOR VISITING</text>
  </g>
  ${barcode}`);
}

// ---- 15. Stamp: a postage stamp with perforated edges ---------------------

function stamp(value) {
  const w = 160;
  const h = 190;
  const holes = [];
  for (let x = 10; x <= w - 10; x += 12) holes.push(`<circle cx="${x}" cy="0" r="4.5"/><circle cx="${x}" cy="${h}" r="4.5"/>`);
  for (let y = 10; y <= h - 10; y += 12) holes.push(`<circle cx="0" cy="${y}" r="4.5"/><circle cx="${w}" cy="${y}" r="4.5"/>`);
  const size = fit(34, 180, value);
  return svg(w, h, value, `  <defs>
    <mask id="perf"><rect width="${w}" height="${h}" fill="#fff"/><g fill="#000">${holes.join("")}</g></mask>
  </defs>
  <style>
    ${BLINK}
    ${NO_MOTION}
  </style>
  <rect width="${w}" height="${h}" fill="#fdf8ee" mask="url(#perf)"/>
  <rect x="14" y="14" width="${w - 28}" height="${h - 28}" fill="#0f766e"/>
  <rect x="20" y="20" width="${w - 40}" height="${h - 40}" fill="none" stroke="#fdf8ee" stroke-opacity="0.5" stroke-width="0.8"/>
  <g transform="translate(${w / 2 - 15} 46) scale(1.5)" fill="none" stroke="#fde68a" stroke-width="1.4" stroke-linejoin="round">
    <g class="blink"><path d="${EYE}"/><circle cx="10" cy="7" r="2.8"/></g>
  </g>
  <text x="${w / 2}" y="${112 - (34 - size) / 3}" text-anchor="middle" font-family="${SERIF}" font-size="${size}" font-weight="700" fill="#fdf8ee">${value}</text>
  <text x="${w / 2}" y="134" text-anchor="middle" font-family="${SERIF}" font-size="11" font-style="italic" fill="#fde68a">profile views</text>
  <text x="${w / 2}" y="160" text-anchor="middle" font-family="${SERIF}" font-size="7.5" letter-spacing="2.5" fill="#fdf8ee" fill-opacity="0.7">FIRST CLASS</text>`);
}

// ---- 16. Ticket: an admission ticket with a tear-off stub -----------------

function ticket(value) {
  const w = 340;
  const h = 110;
  const cut = 250;
  const size = fit(40, 250, value);
  return svg(w, h, value, `  <defs>
    <linearGradient id="body" x1="0" x2="1">
      <stop offset="0" stop-color="#fbbf24"/>
      <stop offset="1" stop-color="#f97316"/>
    </linearGradient>
    <mask id="notch">
      <rect width="${w}" height="${h}" rx="12" fill="#fff"/>
      <circle cx="${cut}" cy="0" r="11" fill="#000"/><circle cx="${cut}" cy="${h}" r="11" fill="#000"/>
    </mask>
  </defs>
  <g mask="url(#notch)">
    <rect width="${w}" height="${h}" fill="url(#body)"/>
    <rect x="${cut}" width="${w - cut}" height="${h}" fill="#7c2d12"/>
  </g>
  <line x1="${cut}" y1="14" x2="${cut}" y2="${h - 14}" stroke="#fff7ed" stroke-width="1.5" stroke-dasharray="4 4"/>
  <g font-family="${SLAB}">
    <text x="22" y="30" font-size="10" font-weight="700" letter-spacing="3" fill="#7c2d12">ADMIT EVERYONE</text>
    <text x="22" y="${78 - (40 - size) / 3}" font-size="${size}" font-weight="700" fill="#431407">${value}</text>
    <text x="22" y="96" font-size="9" letter-spacing="2" fill="#7c2d12">PROFILE VIEWS · ALL SEATS</text>
    <text x="${(cut + w) / 2}" y="40" text-anchor="middle" font-size="9" letter-spacing="2" fill="#fed7aa">NO.</text>
    <text x="${(cut + w) / 2}" y="66" text-anchor="middle" font-size="20" font-weight="700" fill="#fff7ed">001</text>
    <text x="${(cut + w) / 2}" y="86" text-anchor="middle" font-size="8" letter-spacing="2" fill="#fed7aa">GITHUB</text>
  </g>`);
}

// ---- 17. Blueprint: an engineering drawing with dimension lines -----------

function blueprint(value) {
  const size = fit(44, 330, value);
  const textW = Math.max(70, Math.min(250, value.length * size * 0.62));
  return svg(300, 120, value, `  <defs>
    <pattern id="fine" width="10" height="10" patternUnits="userSpaceOnUse">
      <path d="M10 0H0V10" fill="none" stroke="#fff" stroke-opacity="0.08"/>
    </pattern>
    <pattern id="coarse" width="50" height="50" patternUnits="userSpaceOnUse">
      <path d="M50 0H0V50" fill="none" stroke="#fff" stroke-opacity="0.16"/>
    </pattern>
    <linearGradient id="scan" x1="0" x2="1">
      <stop offset="0" stop-color="#bae6fd" stop-opacity="0"/>
      <stop offset="0.85" stop-color="#bae6fd" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#e0f2fe" stop-opacity="0.7"/>
    </linearGradient>
    <clipPath id="card"><rect width="300" height="120" rx="6"/></clipPath>
  </defs>
  <style>
    .pan { animation: pan 10s linear infinite; }
    @keyframes pan { to { transform: translate(-50px, -50px); } }
    .scan { animation: scan 4.5s ease-in-out infinite; }
    @keyframes scan { 0% { transform: translateX(0); } 100% { transform: translateX(330px); } }
    ${NO_MOTION}
  </style>
  <g clip-path="url(#card)">
    <rect width="300" height="120" fill="#1d4e89"/>
    <g class="pan">
      <rect width="350" height="170" fill="url(#fine)"/>
      <rect width="350" height="170" fill="url(#coarse)"/>
    </g>
    <rect class="scan" x="-30" y="0" width="30" height="120" fill="url(#scan)"/>
  </g>
  <rect x="8" y="8" width="284" height="104" fill="none" stroke="#e0f2fe" stroke-width="0.8"/>
  <g font-family="${MONO}" fill="#e0f2fe">
    <text x="18" y="26" font-size="9" letter-spacing="1.5">FIG. 01 — PROFILE VIEWS</text>
    <text x="282" y="26" text-anchor="end" font-size="8" fill-opacity="0.7">SCALE 1:1</text>
    <text x="22" y="${76 - (44 - size) / 3}" font-size="${size}" fill="none" stroke="#e0f2fe" stroke-width="1.1">${value}</text>
  </g>
  <g stroke="#e0f2fe" stroke-width="0.8" fill="none">
    <path d="M22 90V98M${22 + textW} 90V98M22 94H${22 + textW}"/>
    <path d="M26 92 22 94 26 96M${18 + textW} 92 ${22 + textW} 94 ${18 + textW} 96"/>
    <path d="M276 92v12M270 98h12"/>
  </g>
  <rect x="${22 + textW / 2 - 18}" y="89" width="36" height="10" fill="#1d4e89"/>
  <text x="${22 + textW / 2}" y="97" text-anchor="middle" font-family="${MONO}" font-size="8" fill="#e0f2fe">views</text>`);
}

// ---- 18. Brutal: neo-brutalist sticker with a hard offset shadow ----------

function brutal(value) {
  const size = fit(46, 300, value);
  return svg(266, 106, value, `  <style>
    .tag { animation: tag 4s steps(1) infinite; }
    @keyframes tag { 0% { fill: #ff6b9d; } 25% { fill: #5ce1e6; } 50% { fill: #7ed957; } 75% { fill: #ffbd59; } }
    ${NO_MOTION}
  </style>
  <rect x="8" y="8" width="256" height="96" fill="#111"/>
  <rect x="1.5" y="1.5" width="256" height="96" fill="#ffde59" stroke="#111" stroke-width="3"/>
  <rect x="16" y="16" width="70" height="20" fill="#111"/>
  <text x="51" y="30.5" text-anchor="middle" font-family="${DISPLAY}" font-size="11" letter-spacing="1.5" fill="#ffde59">VIEWS</text>
  <g transform="rotate(8 220 26)">
    <rect class="tag" x="192" y="14" width="56" height="24" fill="#ff6b9d" stroke="#111" stroke-width="2.5"/>
    <text x="220" y="31" text-anchor="middle" font-family="${DISPLAY}" font-size="11" fill="#111">LIVE!</text>
  </g>
  <text x="15" y="${84 - (46 - size) / 3}" font-family="${DISPLAY}" font-size="${size}" letter-spacing="-1" fill="#111">${value}</text>`);
}

// ---- 19. LCD: seven-segment digits on a calculator display ----------------

const SEGMENTS = {
  0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc",
  5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg",
};

function segmentDigit(x, y, digit) {
  const w = 22;
  const h = 40;
  const t = 4;
  const half = h / 2 - 4.5;
  const shapes = {
    a: [x + 3, y, w - 6, t],
    g: [x + 3, y + (h - t) / 2, w - 6, t],
    d: [x + 3, y + h - t, w - 6, t],
    f: [x, y + 3, t, half],
    b: [x + w - t, y + 3, t, half],
    e: [x, y + h / 2 + 1.5, t, half],
    c: [x + w - t, y + h / 2 + 1.5, t, half],
  };
  const lit = SEGMENTS[digit] ?? "";
  return Object.entries(shapes)
    .map(([name, [sx, sy, sw, sh]]) => `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="1.5" class="${lit.includes(name) ? "on" : "off"}"/>`)
    .join("");
}

function lcd(value) {
  let x = 0;
  const parts = [];
  for (const ch of value) {
    if (ch === ",") {
      parts.push(`<rect x="${x - 2}" y="36" width="4" height="6" rx="1" class="on"/>`);
      x += 6;
    } else {
      parts.push(segmentDigit(x, 0, ch));
      x += 30;
    }
  }
  const screenW = Math.max(150, x + 24);
  const w = screenW + 32;
  return svg(w, 112, value, `  <defs>
    <linearGradient id="screen" x2="0" y2="1">
      <stop offset="0" stop-color="#8fa07a"/>
      <stop offset="1" stop-color="#a9b991"/>
    </linearGradient>
  </defs>
  <style>.on { fill: #1f2a1a; } .off { fill: #1f2a1a; fill-opacity: 0.07; }</style>
  <rect width="${w}" height="112" rx="14" fill="#2a2a2e"/>
  <rect x="1" y="1" width="${w - 2}" height="110" rx="13" fill="none" stroke="#fff" stroke-opacity="0.08"/>
  <text x="18" y="22" font-family="${SANS}" font-size="9" font-weight="700" letter-spacing="2" fill="#a1a1aa">PROFILE VIEWS</text>
  <text x="${w - 18}" y="22" text-anchor="end" font-family="${SANS}" font-size="8" font-style="italic" fill="#71717a">GS-20</text>
  <rect x="16" y="32" width="${screenW}" height="64" rx="6" fill="url(#screen)"/>
  <rect x="16" y="32" width="${screenW}" height="64" rx="6" fill="none" stroke="#000" stroke-opacity="0.35" stroke-width="2"/>
  <g transform="translate(${16 + screenW - 12 - x + 8} 44) skewX(-6)">${parts.join("")}</g>`);
}

// ---- 20. Graph: a heatmap of squares next to the count --------------------

function graph(value) {
  const levels = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];
  const cols = 12;
  const cells = [];
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < 5; r++) {
      // a fixed pattern that rises to the right, the same on every load
      const level = Math.min(4, Math.max(0, Math.floor(((c * 7 + r * 11) % 9) / 3 + c / 4)));
      // a shimmer that sweeps left to right, forever
      const delay = (c * 0.18 + r * 0.06).toFixed(2);
      cells.push(`<rect class="cell" style="animation-delay:-${delay}s" x="${168 + c * 10}" y="${26 + r * 12}" width="8" height="10" rx="2" fill="${levels[level]}"/>`);
    }
  }
  const size = fit(34, 190, value);
  return svg(300, 100, value, `  <style>
    .cell { animation: shimmer 2.4s ease-in-out infinite; }
    @keyframes shimmer { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
    ${NO_MOTION}
  </style>
  <rect width="300" height="100" rx="12" fill="#0d1117"/>
  <rect x="0.5" y="0.5" width="299" height="99" rx="11.5" fill="none" stroke="#30363d"/>
  <text x="18" y="32" font-family="${SANS}" font-size="11" fill="#8b949e">Profile views</text>
  <text x="17" y="${70 - (34 - size) / 3}" font-family="${SANS}" font-size="${size}" font-weight="600" fill="#e6edf3">${value}</text>
  <text x="18" y="86" font-family="${SANS}" font-size="9.5" fill="#3fb950">▲ counting live</text>
  ${cells.join("")}`);
}

// order is the order shown on the site; the first is the default
export const STYLES = [
  { id: "aurora", name: "Aurora", size: "240 × 110", font: "System sans", render: aurora },
  { id: "flat", name: "Flat", size: "~100 × 20", font: "Verdana", render: flat },
  { id: "pill", name: "Pill", size: "~150 × 36", font: "Rounded", render: pill },
  { id: "minimal", name: "Minimal", size: "200 × 64", font: "Light sans", render: minimal },
  { id: "terminal", name: "Terminal", size: "320 × 96", font: "Monospace", render: terminal },
  { id: "editorial", name: "Editorial", size: "260 × 130", font: "Georgia serif", render: editorial },
  { id: "neon", name: "Neon", size: "300 × 110", font: "Arial Black", render: neon },
  { id: "odometer", name: "Odometer", size: "~240 × 86", font: "Monospace", render: odometer },
  { id: "ring", name: "Ring", size: "150 × 150", font: "Rounded", render: ring },
  { id: "banner", name: "Banner", size: "520 × 160", font: "System sans", render: banner },
  { id: "glass", name: "Glass", size: "280 × 130", font: "System sans", render: glass },
  { id: "retro", name: "Retro", size: "300 × 120", font: "Arial Black italic", render: retro },
  { id: "pixel", name: "Pixel", size: "~150 × 96", font: "Bitmap (drawn)", render: pixel },
  { id: "receipt", name: "Receipt", size: "210 × 176", font: "Monospace", render: receipt },
  { id: "stamp", name: "Stamp", size: "160 × 190", font: "Georgia serif", render: stamp },
  { id: "ticket", name: "Ticket", size: "340 × 110", font: "Slab serif", render: ticket },
  { id: "blueprint", name: "Blueprint", size: "300 × 120", font: "Mono outline", render: blueprint },
  { id: "brutal", name: "Brutal", size: "266 × 106", font: "Arial Black", render: brutal },
  { id: "lcd", name: "LCD", size: "~200 × 112", font: "7-segment (drawn)", render: lcd },
  { id: "graph", name: "Graph", size: "300 × 100", font: "System sans", render: graph },
];

export const DEFAULT_STYLE = STYLES[0].id;

const BY_ID = Object.fromEntries(STYLES.map((s) => [s.id, s.render]));

// unknown or missing style names fall back to the default card
export function generateSVG(count, style = DEFAULT_STYLE) {
  const n = Number(count) || 0;
  const value = n.toLocaleString("en-US");
  return (BY_ID[style] ?? aurora)(value, n);
}
