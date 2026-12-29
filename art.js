// Illustrations drawn in code: the mascot, portraits, flag and project covers.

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

// ── Project covers. 1em = 1/64 of the cover width. ──
const plant = (leaf, pot, kind) => `<svg viewBox="0 0 80 80">${[
  `<path d="M40 54C22 52 14 36 16 22c14 0 24 12 24 32zM40 54c18-2 26-18 24-32-14 0-24 12-24 32zM40 54c-9-14-9-30 0-42 9 12 9 28 0 42z" fill="${leaf}"/>`,
  `<path d="M32 54q-6-26-14-34 14 4 20 34zM38 54q-2-30 2-44 6 14 4 44zM46 54q4-24 18-30-6 14-12 30z" fill="${leaf}"/>`,
  `<rect x="31" y="18" width="18" height="38" rx="9" fill="${leaf}"/><path d="M31 42h-6a5 5 0 0 1-5-5v-6M49 36h6a5 5 0 0 0 5-5v-5" stroke="${leaf}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
][kind]}<path d="M26 52h28l-4 22H30z" fill="${pot}"/><path d="M24 50h32v7H24z" fill="${pot}"/></svg>`;
const G = ['#2f8f57', '#57a639', '#1f7a5c', '#7cb342'], P = ['#e07a4f', '#f2b84b', '#5b7fdb', '#d9577a'];
const ic = n => `<i>${icon(n)}</i>`;

const COVERS = {
  shop: `<div class="c shop"><header><b>${ic('leaf')}Leafline</b><nav>Home&ensp; Indoor&ensp; Outdoor&ensp; Pots&ensp; Care</nav><span>${ic('search')}${ic('heart')}${ic('shopping-cart')}</span></header>
    <h4>Popular <u>Categories</u></h4><p>Find a plant that suits your light</p>
    <div class="cats">${['Succulents', 'Tall', 'Leafy', 'Hanging', 'Pots', 'Gifts'].map((t, i) => `<div style="background:${['#dcefe0', '#fdeacb', '#dfe8fb', '#fbdfe3', '#e8f3cf', '#d6efec'][i]}">${plant(G[i % 4], P[(i + 1) % 4], [2, 1, 0][i % 3])}<b>${t}</b></div>`).join('')}</div>
    <div class="feat"><h4>New <u>Arrivals</u></h4><p>Fresh from the nursery this week</p><div>${[0, 1, 2, 3].map(i => `<div>${plant(G[(i + 1) % 4], P[i], i % 3)}<em style="background:${['#f0525f', '#22b8a5', '#f2b21b', '#f0525f'][i]}">${['New', 'Hot', 'Sale', 'New'][i]}</em></div>`).join('')}</div></div></div>`,
  notes: `<div class="c notes"><header><b>LAYOUT NOTES</b><nav><b>Learn</b><span>Tools</span><span>Laws</span></nav><span>4 of 9 done</span></header>
    <div class="prog"><div><b>Your progress</b><p>Read a lesson, try the example, then mark it done.</p></div><div class="pb"><i></i></div></div>
    <em>Nine short lessons</em><h4>Layout, from A to Z</h4><p class="s">Change the example and see why spacing, size and contrast work.</p>
    <section><header><b>4</b>Space and grouping<span>Mark as done</span></header><div><div><b style="color:#1556c9">Close together</b><p>Items that sit near each other read as one group.</p><q><i></i><i></i><i></i></q></div><div><b style="color:#b8327a">Far apart</b><p>A wide gap tells the eye that a new idea starts.</p><q class="w"><i></i><i></i><i></i></q></div></div></section></div>`,
  desk: `<div class="c desk"><div class="win"><aside><b>${ic('ticket')}Event Desk</b><span class="on">Dashboard</span><span>All events</span><span>Guests</span><span>Check-in</span><span>Settings</span><small>Admin</small></aside>
    <div class="m"><header><b>Dashboard</b><span class="btn">+ New event</span></header>
    <div class="k">${[['calendar', 'Events', '12', '#10b981'], ['users', 'Guests', '480', '#3b82f6'], ['ticket', 'Sign-ups', '512', '#f59e0b'], ['check', 'Checked in', '365', '#a855f7']].map(k => `<div><i style="background:${k[3]}22;color:${k[3]}">${icon(k[0])}</i><p>${k[1]}<b>${k[2]}</b></p></div>`).join('')}</div>
    <div class="g"><div><b>Event status</b><div class="dn"><i></i><p>● Done 7<br>● Live 2<br>● Planned 3</p></div></div><div><b>Sign-ups by week</b><div class="bs">${[34, 52, 40, 68, 80, 62, 92].map(h => `<i style="height:${h}%"></i>`).join('')}</div></div></div></div></div></div>`,
  leave: `<div class="c leave"><div><small>TEAM PROJECT 2 · JUL 2026</small><h4>Leave<br>Planner</h4><p>Ask, approve and see it on one calendar</p><span>Vue.js</span><span>Laravel</span><span>MySQL</span><span>REST API</span></div>
    <div class="cal"><header><b>July 2026</b>Leave calendar</header><div>${Array.from({ length: 35 }, (_, i) => `<i class="${i < 3 || i > 33 ? 'n' : [8, 9, 19].includes(i) ? 'a' : [16, 24, 25].includes(i) ? 'p' : ''}"></i>`).join('')}</div><footer><u class="a"></u>Approved <u class="p"></u>Pending</footer></div></div>`,
  handy: `<div class="c handy"><small>TEAM PROJECT 1 · MAR – APR 2026</small><h4>Handy</h4><p>Home repair booking</p><div><span>React</span><span>Node.js</span><span>MySQL</span><span>Redis</span></div><i>${icon('wrench')}</i></div>`,
  spend: `<div class="c spend"><aside><b>Spendwise</b><div>${AVATAR}</div><small>Welcome back</small><span class="on">Dashboard</span><span>Transactions</span><span>Budgets</span><span>Savings goals</span></aside>
    <div class="m"><div class="k">${[['Balance', '₹84,200', '#e8eaf2'], ['Income', '₹52,000', '#34d399'], ['Spent', '₹31,450', '#fb7185'], ['Saved', '39%', '#60a5fa']].map(k => `<div><small>${k[0]}</small><b style="color:${k[2]}">${k[1]}</b></div>`).join('')}</div>
    <div class="g"><div><b>By category</b><i class="pie"></i></div><div><b>By month</b><div class="bs">${[[60, 40], [72, 52], [66, 38], [80, 60], [74, 44], [90, 55]].map(p => `<span><i style="height:${p[0]}%"></i><i style="height:${p[1]}%"></i></span>`).join('')}</div></div></div></div></div>`,
};
const cover = p => `<div class="cover">${COVERS[p.cover] || `<img src="${p.cover}" alt="">`}</div>`;
