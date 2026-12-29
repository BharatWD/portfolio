// Illustrations drawn in code: the mascot, portraits, and flag.

// Outline icons ("~") are stroked, brand icons are filled.
const icon = n => {
  const p = ICONS[n] || '', line = p[0] === '~';
  return `<svg viewBox="0 0 24 24" aria-hidden="true" ${line ? 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' : 'fill="currentColor"'}>${line ? p.slice(1) : p}</svg>`;
};

const HEAD = `
  <circle cx="33" cy="64" r="5.5" fill="#d3946c"/><circle cx="87" cy="64" r="5.5" fill="#d3946c"/>
  <rect x="34" y="38" width="52" height="50" rx="25" fill="#e5ab84"/>
  <g fill="#241a18"><circle cx="38" cy="45" r="10"/><circle cx="47" cy="36" r="11"/><circle cx="60" cy="32" r="12"/><circle cx="73" cy="36" r="11"/><circle cx="82" cy="45" r="10"/><circle cx="34" cy="54" r="6"/><circle cx="86" cy="54" r="6"/><circle cx="52" cy="43" r="8"/><circle cx="67" cy="42" r="8"/></g>
  <g fill="none" stroke="#5a443c" stroke-width="2" stroke-linecap="round"><path d="M44 32q5-5 10-2M64 27q7 0 9 5M37 43q0-5 4-7"/></g>
  <circle cx="42" cy="75" r="4" fill="#ee7f6d" opacity=".4"/><circle cx="78" cy="75" r="4" fill="#ee7f6d" opacity=".4"/>
  <rect x="39.5" y="57" width="18" height="15" rx="6.5" fill="#fff" fill-opacity=".28" stroke="#fff" stroke-width="2"/><rect x="62.5" y="57" width="18" height="15" rx="6.5" fill="#fff" fill-opacity=".28" stroke="#fff" stroke-width="2"/><path d="M57.500 63.500h5" stroke="#fff" stroke-width="2"/>
  <g class="eyes"><circle cx="49" cy="65" r="3.300" fill="#1b1412"/><circle cx="71" cy="65" r="3.300" fill="#1b1412"/><circle cx="50.300" cy="63.700" r="1.100" fill="#fff"/><circle cx="72.300" cy="63.700" r="1.100" fill="#fff"/></g>
  <path d="M53 78q7 6 14 0" fill="none" stroke="#7a3b2a" stroke-width="2.200" stroke-linecap="round"/>`;

function mascot(pose) {
  const arm = d => `<path d="${d}" fill="none" stroke="#7f95cf" stroke-width="15" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#2a3763" stroke-width="13" stroke-linecap="round"/>`;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="6.500" fill="#e5ab84"/>`;
  const arms = {
    hold: arm('M42 106C24 92 22 54 32 22') + hand(33, 14) + arm('M78 106C96 92 98 54 88 22') + hand(87, 14),
    wave: arm('M42 106Q31 118 33 132') + hand(34, 139) + `<g class="hi">${arm('M78 106Q100 98 100 72')}${hand(100, 63)}</g>`,
    jet: arm('M42 106Q30 116 32 130') + hand(33, 137) + arm('M78 106Q90 116 88 130') + hand(87, 137),
  }[pose === 'stand' ? 'jet' : pose];
  const flame = x => `<g class="flame"><path d="M${x - 7} 150q7 34 14 0z" fill="#22d3ee"/><path d="M${x - 4} 150q4 20 8 0z" fill="#e8feff"/></g>`;
  const pack = pose === 'jet' ? [22, 98].map(x => `${flame(x)}<rect x="${x - 8}" y="104" width="16" height="42" rx="7" fill="#dfe6f2"/><path d="M${x - 8} 112a8 9 0 0 1 16 0z" fill="#f43f5e"/><rect x="${x - 6}" y="144" width="12" height="7" rx="2" fill="#64748b"/>`).join('') : '';
  return `<svg class="mascot ${pose}" viewBox="0 0 120 190" aria-hidden="true">${pack}
    <rect x="47" y="148" width="11" height="20" rx="3" fill="#15161d"/><rect x="62" y="148" width="11" height="20" rx="3" fill="#15161d"/>
    <ellipse cx="51" cy="171" rx="10" ry="5.500" fill="#fff"/><ellipse cx="69" cy="171" rx="10" ry="5.500" fill="#fff"/>
    <path d="M40 101Q60 90 80 101L87 150Q60 159 33 150Z" fill="#2a3763" stroke="#7f95cf"/>
    <path d="M46 130h28l5 16q-19 5-38 0z" fill="#1e2849"/><path d="M34 102Q60 78 86 102 60 118 34 102Z" fill="#1e2849"/>
    ${arms}${HEAD}<path d="M54 104v14M66 104v14" stroke="#ffb020" stroke-width="2.500" stroke-linecap="round"/></svg>`;
}

const FLAG = `<svg viewBox="0 0 30 20" role="img" aria-label="India"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6.700" fill="#ff9933"/><rect y="13.300" width="30" height="6.700" fill="#138808"/><circle cx="15" cy="10" r="2.500" fill="none" stroke="#000080" stroke-width=".6"/><path d="M15 7.500v5M12.500 10h5M13.200 8.200l3.600 3.600M16.800 8.200l-3.600 3.600" stroke="#000080" stroke-width=".3"/></svg>`;

const AVATAR = `<svg viewBox="22 14 76 76" aria-hidden="true"><rect x="22" y="14" width="76" height="76" fill="#1d3fae"/><circle cx="84" cy="24" r="22" fill="#3b6dff"/>${HEAD}</svg>`;

// Four illustrated portraits. SITE.photos replaces them with real images.
const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const PORTRAITS = [
  // studio
  `<rect width="400" height="560" fill="#8f3a2e"/><rect y="430" width="400" height="130" fill="#6f2a22"/><g transform="rotate(-3 200 110)"><rect x="118" y="50" width="164" height="104" fill="#241510"/><rect x="128" y="60" width="144" height="84" fill="#e8b45a"/><path d="M128 144l44-46 28 26 30-40 42 60z" fill="#7a3b1f"/><circle cx="238" cy="82" r="11" fill="#fff3d0"/></g>`,
  // night city
  `<rect width="400" height="560" fill="#131a3d"/><circle cx="310" cy="90" r="34" fill="#f8e7b0"/>${(() => { const r = seeded(7); let s = ''; for (let i = 0; i < 9; i++) { const x = i * 46 - 8, h = 130 + r() * 170; s += `<rect x="${x}" y="${470 - h}" width="42" height="${h}" fill="${i % 2 ? '#1f2a5c' : '#273573'}"/>`; for (let k = 0; k < 10; k++) s += `<rect x="${x + 6 + Math.floor(r() * 3) * 12}" y="${480 - h + Math.floor(r() * 8) * 17}" width="6" height="9" fill="#ffd166" opacity="${.4 + r() * .6}"/>`; } return s; })()}<rect y="460" width="400" height="100" fill="#0c1029"/>`,
  // cricket ground
  `<rect width="400" height="560" fill="#7cc4ee"/><g fill="#fff" opacity=".9"><ellipse cx="90" cy="100" rx="52" ry="16"/><ellipse cx="122" cy="88" rx="32" ry="16"/><ellipse cx="300" cy="150" rx="48" ry="14"/></g><path d="M0 330q200-60 400 0v230H0z" fill="#3f9b45"/><path d="M0 330q200-60 400 0v14q-200-58-400 0z" fill="#e9eef5"/><path d="M140 560l34-210h52l34 210z" fill="#d9b67a"/><g fill="#f6ead0"><rect x="316" y="300" width="6" height="74"/><rect x="328" y="300" width="6" height="74"/><rect x="340" y="300" width="6" height="74"/><rect x="314" y="296" width="34" height="5"/></g>`,
  // mountains in snow
  `<rect width="400" height="560" fill="#9fb7d9"/><path d="M-20 400L110 150 210 330 290 200 430 400z" fill="#5d7aa8"/><path d="M110 150l-34 66 24-10 14 20 18-22 16 8zM290 200l-28 46 20-8 12 16 14-18 14 8z" fill="#fff"/><path d="M0 390q110-46 210-10t190-10v190H0z" fill="#f3f7ff"/>${(() => { const r = seeded(31); let s = ''; for (let i = 0; i < 60; i++) s += `<circle cx="${r() * 400}" cy="${r() * 560}" r="${1 + r() * 3}" fill="#fff" opacity="${.4 + r() * .6}"/>`; return s; })()}`,
].map((bg, i) => `<svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrated portrait ${i + 1}">${bg}<svg x="42" y="168" width="316" height="500" viewBox="0 0 120 190">${mascot(['stand', 'wave', 'hold', 'stand'][i]).replace(/<svg[^>]*>|<\/svg>/g, '')}</svg></svg>`);

const cover = p => `<div class="cover"><img src="${p.cover}" alt=""></div>`;
