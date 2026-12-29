{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };

// Brand colours for tool icons. Tools left out use the text colour, so they stay visible in both themes.
const TINT = { HTML5: '#e34f26', CSS3: '#663399', JavaScript: '#e6c700', TypeScript: '#3178c6', 'Vue.js': '#42b883', React: '#38bdf8', 'Tailwind CSS': '#06b6d4', Bootstrap: '#7952b3', Vite: '#8b5cf6', PHP: '#777bb4', Laravel: '#ff2d20', 'Node.js': '#5fa04e', Python: '#3776ab', 'REST API': '#8b5cf6', MySQL: '#4e8fb8', PostgreSQL: '#4169e1', SQLite: '#0f80cc', Redis: '#ff4438', 'AWS EC2': '#ff9900', Docker: '#2496ed', Linux: '#eab308', Ubuntu: '#e95420', Nginx: '#009639', Apache: '#d22128', SSL: '#22c55e', DNS: '#3b82f6', 'Visual Studio Code': '#0098ff', Git: '#f05032', GitLab: '#fc6d26', Postman: '#ff6c37', npm: '#cb3837', Composer: '#b0793a', Figma: '#f24e1e', Canva: '#00c4cc', 'Adobe Photoshop': '#31a8ff', FigJam: '#9747ff', Jira: '#2684ff', Trello: '#0c66e4', ChatGPT: '#10a37f' };
const tint = n => TINT[n] ? ` style="--k:${TINT[n]}"` : '';

let lang = store.get('lang') === 'hi' ? 'hi' : 'en';
const t = k => TEXT[lang][k];
const tr = v => v && typeof v === 'object' ? v[lang] : v ?? '';

function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('on');
  clearTimeout(toast.id); toast.id = setTimeout(() => el.classList.remove('on'), 3200);
}

// ── Segmented controls: one sliding thumb each ──
function thumb(seg) {
  const on = $('[aria-pressed=true]', seg);
  let th = $('.thumb', seg);
  if (!th) seg.prepend(th = Object.assign(document.createElement('span'), { className: 'thumb' }));
  th.style.width = on.offsetWidth + 'px'; th.style.transform = `translateX(${on.offsetLeft}px)`;
}
function segment(id, pick) {
  const seg = $(id);
  seg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(b.dataset.v); });
  const set = v => { $$('button', seg).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); thumb(seg); pick(v); };
  return set;
}

// ── Static art and icons ──
$$('[data-i]').forEach(e => e.innerHTML = icon(e.dataset.i));
$$('[data-art]').forEach(e => e.innerHTML = { avatar: AVATAR, flag: FLAG }[e.dataset.art] || mascot(e.dataset.art));
const links = { linkedin: SITE.linkedin, telegram: SITE.telegram, mail: 'mailto:' + SITE.email, tel: 'tel:' + SITE.phone.replace(/[^+\d]/g, '') };
function wireLinks(r = document) { $$('[data-href]', r).forEach(a => { a.href = links[a.dataset.href]; if (/^http/.test(a.href)) { a.target = '_blank'; a.rel = 'noopener'; } }); }
wireLinks();

// ── Text and lists. Runs again on every language change. ──
let filter = 'all', cards = [];
function render() {
  root.lang = lang;
  $$('[data-t]').forEach(e => e.innerHTML = t(e.dataset.t).replace('{name}', SITE.name));
  $$('[data-site]').forEach(e => e.textContent = tr(SITE[e.dataset.site]));
  $$('[data-ph]').forEach(e => e.placeholder = t(e.dataset.ph));
  $$('[data-label]').forEach(e => e.setAttribute('aria-label', t(e.dataset.label)));
  $$('[data-stat]').forEach(e => e.textContent = SITE.stats[e.dataset.stat]);
  $$('[data-bio]').forEach(e => e.textContent = tr(SITE.bio[e.dataset.bio]));
  $$('[data-words]').forEach(e => { e.innerHTML = t(e.dataset.words).split(' ').map((w, i) => `<span class="w" style="--i:${i}"><span>${w}</span></span>`).join(' '); });

  $('#cards').innerHTML = SITE.skills.map((s, i) => `<article class="skill" style="--c:${s.color}"><header><i>${icon(s.icon)}</i><h3>${tr(s.title)}</h3><code>${String(i + 1).padStart(2, 0)}</code></header><ul class="chips">${s.tools.map(n => `<li${tint(n)}>${icon(n)}${n}</li>`).join('')}</ul></article>`).join('');

  $('#steps').innerHTML = SITE.journey.map(j => `<li class="${j.state}"><div class="t"><b>${tr(j.tag)}</b>${tr(j.date)}${j.state === 'next' ? ' · ' + t('next') : ''}</div><h4>${tr(j.title)}</h4>${j.text ? `<p>${tr(j.text)}</p>` : ''}${j.tools.length ? `<ul>${j.tools.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</li>`).join('');
  const done = SITE.journey.filter(j => j.state === 'done').length, all = SITE.journey.length;
  $('#mile').textContent = `${done}/${all}`; $('#pct').textContent = Math.round(done / all * 100) + '%';
  $('#jNow').textContent = tr(SITE.journey.find(j => j.state === 'now')?.title);
  const nx = SITE.journey.find(j => j.state === 'next'); $('#jNext').textContent = nx ? `${tr(nx.title)} · ${tr(nx.date)}` : '';
  drawGrid(); word(true); $$('.seg').forEach(thumb); measure();
}

// ── Projects ──
function drawGrid() {
  $('#grid').innerHTML = SITE.projects.map((p, i) => filter !== 'all' && p.cat !== filter ? '' :
    `<article data-p="${i}"><button class="shot" data-open="${i}" aria-label="${p.title}, ${t('details')}">${cover(p)}<span>${t(p.cat)}</span><span>${p.date}</span></button><h3>${p.title}</h3><div class="acts"><button data-open="${i}">${t('details')}${icon('arrow-right')}</button>${demoLink(p)}</div></article>`).join('');
}
const demoLink = (p, cls = '') => p.demo ? `<a class="${cls}" href="${p.demo}" data-demo="${p.title}">${t('demo')}${icon('arrow-up-right')}</a>` : '';
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o) return openProject(+o.dataset.open);
  const a = e.target.closest('[data-demo]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); dlg.close(); dlg.className = 'demo';
  dlg.innerHTML = `<header><b id="dlg-title">${a.dataset.demo}</b>${self === top ? `<a href="${a.getAttribute('href')}" target="_blank" rel="noopener">${t('newTab')}</a>` : ''}<button class="x" aria-label="${t('close')}">${icon('x')}</button></header><iframe name="demo" title="${a.dataset.demo}" src="${a.getAttribute('href')}"></iframe>`; dlg.showModal();
});

const dlg = $('#dlg');
function openDialog(html) { dlg.className = ''; dlg.innerHTML = `<button class="x" aria-label="${t('close')}">${icon('x')}</button>` + html; wireLinks(dlg); dlg.showModal(); dlg.scrollTop = 0; }
dlg.addEventListener('close', () => { if (!dlg.open) $('iframe', dlg)?.remove(); }); // stops the app that was running inside
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.x')) dlg.close(); });
function openProject(i) {
  const p = SITE.projects[i];
  openDialog(`<div class="dhero">${cover(p)}${cover(p)}</div><div class="dbody"><small>${t(p.cat)}, ${p.date}</small><h3 id="dlg-title">${p.title}</h3><p>${tr(p.about)}</p><h4>${t('built')}</h4><ol>${p.built.map(b => `<li>${b}</li>`).join('')}</ol>
    <aside><dl><dt>${t('fRole')}</dt><dd>${p.role}</dd><dt>${t('timeline')}</dt><dd>${p.date}</dd></dl><h4>${t('stack')}</h4><ul class="chips">${p.tech.map(n => `<li${tint(n)}>${icon(n)}${n}</li>`).join('')}</ul>${demoLink(p, 'solid')}</aside></div>`);
}

// Hero stack. On wide screens the four cards fly into the first four grid slots as you scroll.
const SLOTS = [[0, 0, -3.5], [34, -4, 5], [-20, 8, -10], [14, 16, 6]];
const slot = k => SLOTS[order.indexOf(k)];
let order = [0, 1, 2, 3], geo = null, wasP = -1;
const flyers = [0, 1, 2, 3].map(k => { const d = document.createElement('div'); d.className = 'fly'; d.innerHTML = cover(SITE.projects[k]); d.setAttribute('aria-hidden', 'true'); $('main').append(d); return d; });
function measure() {
  const y = scrollY, box = e => { const r = e.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + y, w: r.width, h: r.height }; };
  const s = box($('#stack')), shots = [0, 1, 2, 3].map(k => $(`#grid [data-p="${k}"] .shot`));
  const wide = innerWidth > 1080 && !calm && filter === 'all';
  geo = { s, shots, g: wide ? shots.map(box) : null, start: 30, end: 0 };
  if (wide) geo.end = geo.g[0].y - innerHeight * .42;
  const size = geo.g ? geo.g[0].w : s.w;
  flyers.forEach(f => { f.style.width = size + 'px'; });
  geo.size = size; wasP = -1; fly(); trailSize();
}
function fly() {
  if (!geo) return;
  const p = geo.g ? clamp((scrollY - geo.start) / (geo.end - geo.start), 0, 1) : 0;
  if (p === wasP) return; wasP = p;
  flyers.forEach((f, k) => {
    const q = clamp(p * 1.3 - k * .1, 0, 1), e = q < .5 ? 4 * q ** 3 : 1 - (-2 * q + 2) ** 3 / 2;
    const [dx, dy, r] = slot(k), a = geo.s, b = geo.g?.[k] || a, sc0 = a.w / geo.size;
    // Rotate about the centre: place the centre, then step back by half the size.
    const cx = lerp(a.x + a.w / 2 + dx, b.x + b.w / 2, e), cy = lerp(a.y + a.h / 2 + dy, b.y + b.h / 2, e), sc = lerp(sc0, 1, e);
    f.style.transform = `translate(${cx}px,${cy}px) rotate(${lerp(r, 0, e)}deg) scale(${sc}) translate(-50%,-50%)`;
    f.style.zIndex = 8 - order.indexOf(k);
    f.style.visibility = q >= 1 ? 'hidden' : 'visible';
    geo.shots[k]?.classList.toggle('away', !!geo.g && q < 1);
  });
}
$('#stack').addEventListener('click', () => {
  flyers.forEach(f => f.classList.add('swap')); order.push(order.shift()); wasP = -1; fly();
  setTimeout(() => flyers.forEach(f => f.classList.remove('swap')), 700);
});

// ── Skills: pointer glow, and the globe ──
$('#cards').addEventListener('pointermove', e => { const c = e.target.closest('.skill'); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); } });

// Runs a frame loop only while the element is on screen.
function whileVisible(el, frame) {
  let on = false, last = 0;
  const tick = now => { if (!on) return; frame(now, Math.min(50, now - last || 16)); last = now; if (!calm) requestAnimationFrame(tick); };
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(tick); }).observe(el);
}

let globeReady = false;
function startGlobe() {
  if (globeReady) return; globeReady = true;
  const space = $('.space'), names = SITE.skills.flatMap(s => s.tools), n = names.length;
  $('#orbit').innerHTML = names.map(x => `<button aria-label="${x}"${tint(x)}>${icon(x)}</button>`).join('');
  const btns = $$('#orbit button'), pts = names.map((_, i) => { const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r]; });
  const paint = earth($('#earth'));
  let yaw = -1.2, pitch = .28, vy = .0032, vp = 0, held = null;
  const draw = now => {
    const R = $('#earth').offsetWidth * .78, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    pts.forEach(([x, y, z], i) => {
      const X = x * cy + z * sy, Z0 = -x * sy + z * cy, Y = y * cp - Z0 * sp, Z = y * sp + Z0 * cp, b = btns[i].style;
      b.transform = `translate(${X * R}px,${-Y * R}px) scale(${.78 + Z * .24})`; b.zIndex = Z > 0 ? 3 : 1; b.opacity = Z > 0 ? 1 : .3 + (Z + 1) * .4;
    });
    paint?.(yaw, pitch, now / 1000);
  };
  whileVisible(space, (now, dt) => {
    if (!held) { yaw += vy * dt / 16; pitch = clamp(pitch + vp * dt / 16, -1, 1); vy = lerp(vy, $('#orbit :hover') ? 0 : .0032, .04); vp *= .94; }
    draw(now);
  });
  space.addEventListener('pointerdown', e => { held = [e.clientX, e.clientY]; });
  addEventListener('pointermove', e => { if (!held) return; vy = (e.clientX - held[0]) * .006; vp = (e.clientY - held[1]) * .006; yaw += vy; pitch = clamp(pitch + vp, -1, 1); held = [e.clientX, e.clientY]; if (calm) draw(0); });
  for (const x of ['pointerup', 'pointercancel']) addEventListener(x, () => held = null);
}

// Earth drawn in a fragment shader from the land mask in earth.js.
function earth(cv) {
  const S = cv.width = cv.height = Math.round(cv.offsetWidth * Math.min(2, devicePixelRatio || 1));
  const gl = cv.getContext('webgl', { premultipliedAlpha: true });
  if (!gl) { cv.style.background = 'radial-gradient(circle at 32% 28%,#7fe0ff,#1773d1 45%,#062a66)'; return null; }
  const FS = `precision highp float;uniform sampler2D m;uniform vec2 r;uniform float s,T;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+7.;a*=.5;}return v;}
vec3 inv(vec3 v){float c=cos(r.y),q=sin(r.y);v=vec3(v.x,v.y*c+v.z*q,-v.y*q+v.z*c);c=cos(r.x);q=sin(r.x);return vec3(v.x*c-v.z*q,v.y,v.x*q+v.z*c);}
vec2 tx(vec3 p){return texture2D(m,vec2(atan(p.x,p.z)/6.28318+.5,.5-asin(clamp(p.y,-1.,1.))/3.14159)).rg;}
void main(){vec2 u=gl_FragCoord.xy/s*2.-1.;float d=length(u);if(d>1.){gl_FragColor=vec4(0);return;}
vec3 N=vec3(u,sqrt(1.-d*d)),L=normalize(vec3(-.55,.6,.75)),p=inv(N),l=inv(L);vec2 a=tx(p);float land=smoothstep(.35,.65,a.x);
float edge=land-smoothstep(.35,.65,tx(normalize(p+l*.022)).x),bump=fb(p*15.)-fb((p+l*.03)*15.),q=fb(p*5.+3.);
vec3 sea=mix(vec3(.01,.16,.5),vec3(.08,.7,.92),smoothstep(.02,.6,a.y));sea+=.05*(fb(p*9.)-.5);
vec3 g=mix(vec3(.12,.36,.04),vec3(.62,.8,.13),smoothstep(.3,.68,q));g*=1.+bump*2.6;g=mix(g,vec3(.95,.98,1.),smoothstep(.86,.92,abs(p.y)+q*.05-.02));
vec3 c=mix(sea,g,land);c+=edge*vec3(.35,.42,.12);
float w=fb(p*vec3(2.2,4.4,2.2)+fb(p*3.5)*1.7+T*.015);w=smoothstep(.56,.78,w)*.85;c=mix(c,vec3(1),w);
float k=max(dot(N,L),0.);c*=.32+k*.95;c+=(1.-land)*pow(max(dot(reflect(-L,N),vec3(0,0,1)),0.),22.)*.55;c+=pow(1.-N.z,3.)*vec3(.12,.5,.85);
float A=1.-smoothstep(1.-3./s,1.,d);gl_FragColor=vec4(c*A,A);}`;
  const pr = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, FS]]) { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh)); gl.attachShader(pr, sh); }
  gl.linkProgram(pr); gl.useProgram(pr); gl.viewport(0, 0, S, S);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
  const u = x => gl.getUniformLocation(pr, x), ur = u('r'), uT = u('T'); gl.uniform1f(u('s'), S);
  let ready = false; const img = new Image();
  let last = [0, 0, 0];
  const paint = (y, p, T) => { last = [y, p, T]; if (!ready) return; gl.uniform2f(ur, y, p); gl.uniform1f(uT, T % 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  img.onload = () => { gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); ready = true; paint(...last); };
  img.src = EARTH;
  return paint;
}

// ── Profile: portraits, counters, project strip ──
const shots = SITE.photos.length ? SITE.photos.map((s, i) => `<img src="${s}" alt="${SITE.name}, photo ${i + 1}">`) : PORTRAITS;
$('#photos').innerHTML = shots.join('');
$('#bars').innerHTML = shots.map((_, i) => `<button aria-label="Photo ${i + 1} of ${shots.length}" data-n="${i}"></button>`).join('');
let photo = 0, photoTimer;
function showPhoto(i) {
  photo = i % shots.length;
  [...$('#photos').children].forEach((e, k) => e.classList.toggle('on', k === photo)); $$('#bars button').forEach((b, k) => b.setAttribute('aria-pressed', k === photo));
  clearTimeout(photoTimer); if (!calm) photoTimer = setTimeout(() => showPhoto(photo + 1), 4000);
}
$('#bars').addEventListener('click', e => { if (e.target.dataset.n) showPhoto(+e.target.dataset.n); });
showPhoto(0);
$('#strip').innerHTML = SITE.profileOrder.map(i => { const p = SITE.projects[i]; return `<li><button data-open="${i}"><span class="o">${cover(p)}</span>${p.title}<em>'${p.date.slice(-2)}</em>${p.badge ? `<em>${p.badge}</em>` : ''}</button></li>`; }).join('');
$('#viewProfile').addEventListener('click', () => openDialog(`<div class="pdlg"><div>${shots[photo]}</div><div><h3 id="dlg-title">${SITE.handle}</h3><p>${t('role')}, ${tr(SITE.place)}</p>${SITE.bio.map(b => `<p>${tr(b)}</p>`).join('')}<div class="social"><a data-href="linkedin" aria-label="LinkedIn">${icon('linkedin')}</a><a data-href="telegram" aria-label="Telegram">${icon('telegram')}</a><a data-href="mail" aria-label="Email">${icon('mail')}</a></div></div></div>`));

function countUp(el) {
  const end = SITE.stats[el.dataset.count], t0 = performance.now();
  const step = now => { const p = calm ? 1 : clamp((now - t0) / 900, 0, 1); el.textContent = Math.round(end * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
$$('[data-count]').forEach(e => e.textContent = SITE.stats[e.dataset.count]);
const seen = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; seen.unobserve(e.target); if (e.target.id === 'profile') $$('[data-count]').forEach(countUp); else e.target.classList.add('in'); }), { threshold: .2 });
$$('[data-words],#profile').forEach(e => seen.observe(e));
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { $('#pctbar').style.width = $('#pct').textContent; o.disconnect(); } }).observe($('.panel'));

// ── Journey: a snake follows the scroll position down the trail ──
const snake = $('#snake'), sx = snake.getContext('2d'), PAD = 14;
let trail = { h: 0, dots: [], stop: 0 }, headY = 0;
const sway = y => 36 + 13 * Math.sin(y / 41 + .6);
function trailSize() {
  const li = [...$('#steps').children], d = Math.min(2, devicePixelRatio || 1), h = $('#steps').offsetHeight + 40;
  snake.width = 72 * d; snake.height = h * d; snake.style.height = h + 'px'; sx.setTransform(d, 0, 0, d, 0, 0);
  trail = { h, dots: li.map(e => ({ y: e.offsetTop + 10.5 + PAD, s: e.className })) };
  const now = trail.dots.find(x => x.s === 'now') || trail.dots.at(-1); trail.stop = now.y + 40;
  drawSnake(0);
}
function drawSnake(now) {
  const c = sx, dark = root.dataset.mode === 'dark', end = trail.dots.at(-1)?.y || 0; if (!end) return;
  c.clearRect(0, 0, 72, trail.h); c.lineCap = 'round'; c.lineJoin = 'round';
  const line = (a, b, step = 3) => { c.beginPath(); for (let y = a; y < b; y += step) c.lineTo(sway(y), y); c.lineTo(sway(b), b); };
  c.strokeStyle = dark ? '#ffffff40' : '#00000040'; c.lineWidth = 2; c.setLineDash([.1, 6]); line(trail.dots[0].y, end); c.stroke(); c.setLineDash([]);
  if (headY > 24) {
    const T = 8, w = y => 15 * clamp((y - T) / 60, .12, 1);
    c.save(); c.shadowColor = '#2f6bff'; c.shadowBlur = 16; c.strokeStyle = '#1b46b8'; c.lineWidth = 10; line(T + 20, headY); c.stroke(); c.restore();
    c.lineCap = 'butt';
    for (let y = T; y < headY; y += 1.5) { // body in thin slices: blue with gold bands
      const band = (y % 30) < 9; c.strokeStyle = band ? (y % 3 < 1.5 ? '#f6c21c' : '#e3a90c') : (y % 4.5 < 1.5 ? '#1a3f9f' : '#2050c4');
      c.lineWidth = w(y); c.beginPath(); c.moveTo(sway(y), y); c.lineTo(sway(y + 2.6), y + 2.6); c.stroke();
    }
    c.lineCap = 'round'; c.strokeStyle = '#ffffff70'; c.lineWidth = 1.8; c.beginPath(); for (let y = T + 14; y < headY - 8; y += 3) c.lineTo(sway(y) - w(y) * .22, y); c.stroke();
  }
  for (const p of trail.dots) {
    const on = headY >= p.y, next = p.s === 'next'; c.beginPath(); c.arc(sway(p.y), p.y, 5.5, 0, 7); c.fillStyle = on && p.s === 'now' ? '#18b849' : dark ? '#0a0a0a' : '#fafafa'; c.fill();
    c.lineWidth = 2.4; c.strokeStyle = on ? '#1b3f9a' : dark ? '#4a4a52' : '#b5b5bd'; if (next) c.setLineDash([2.4, 2.6]); c.stroke(); c.setLineDash([]);
  }
  // head
  const a = Math.atan2(sway(headY + 2) - sway(headY - 2), 4);
  c.save(); c.translate(sway(headY), headY); c.rotate(-a);
  if (now % 2600 < 420) { const l = 9 * Math.sin(now % 2600 / 420 * Math.PI); c.strokeStyle = '#f0274f'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(0, 17); c.lineTo(0, 18 + l); c.lineTo(-3, 22 + l); c.moveTo(0, 18 + l); c.lineTo(3, 22 + l); c.stroke(); }
  c.fillStyle = '#f7c325'; c.strokeStyle = '#a87900'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, -13); c.bezierCurveTo(12, -13, 16, -2, 12, 7); c.bezierCurveTo(9, 14, 5, 19, 0, 19); c.bezierCurveTo(-5, 19, -9, 14, -12, 7); c.bezierCurveTo(-16, -2, -12, -13, 0, -13); c.fill(); c.stroke();
  c.fillStyle = '#2050c4'; c.beginPath(); c.moveTo(-8, -9); c.lineTo(0, -2); c.lineTo(8, -9); c.lineTo(0, -5.5); c.fill();
  for (const s of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(s * 6.4, 3, 3.6, 0, 7); c.fill(); c.fillStyle = '#10204f'; c.beginPath(); c.ellipse(s * 6.4, 3.4, 1.2, 2.6, 0, 0, 7); c.fill(); c.fillStyle = '#a87900'; c.beginPath(); c.arc(s * 2, 14, .9, 0, 7); c.fill(); }
  c.restore();
}
whileVisible($('.trail'), now => {
  const top = snake.getBoundingClientRect().top, want = clamp(innerHeight * .62 - top, 16, trail.stop);
  headY = calm ? want : Math.abs(want - headY) < .3 ? want : lerp(headY, want, .12); drawSnake(now);
});
if (calm) addEventListener('scroll', () => { headY = clamp(innerHeight * .62 - snake.getBoundingClientRect().top, 16, trail.stop); drawSnake(0); }, { passive: true });

// ── Contact: rotating word, copy, form ──
let wi = 0;
function word(reset) {
  const el = $('#word'), ws = t('words');
  if (reset) { wi = 0; el.innerHTML = ws.map((w, i) => `<span class="${i ? 'dn2' : ''}">${w}</span>`).join(''); }
  else { const s = [...el.children]; s.forEach((e, i) => e.className = i === wi ? 'up' : 'dn2'); wi = (wi + 1) % s.length; s[wi].className = ''; }
  el.style.width = el.children[wi].offsetWidth + 'px'; el.style.boxSizing = 'content-box';
}
if (!calm) setInterval(() => { if (!document.hidden) word(); }, 2200);

$('#copy').addEventListener('click', async () => {
  const s = $('#copy span');
  try { await navigator.clipboard.writeText(SITE.email); s.textContent = t('copied'); $('#copy i').innerHTML = icon('check'); setTimeout(() => { s.textContent = t('copy'); $('#copy i').innerHTML = icon('copy'); }, 1800); }
  catch { toast(SITE.email); }
});

const F = { name: ['#f-name', '#e-name', v => v ? '' : t('eName')], email: ['#f-email', '#e-email', v => /^\S+@\S+\.\S+$/.test(v) ? '' : t('eEmail')], msg: ['#f-msg', '#e-msg', v => v ? '' : t('eMsg')] };
const check = k => { const [i, e, f] = F[k], m = f($(i).value.trim()); $(e).textContent = m; $(i).setAttribute('aria-invalid', !!m); return !m; };
Object.keys(F).forEach(k => $(F[k][0]).addEventListener('input', () => { if ($(F[k][0]).getAttribute('aria-invalid') === 'true') check(k); }));
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const bad = Object.keys(F).filter(k => !check(k)); if (bad.length) return $(F[bad[0]][0]).focus();
  const v = k => $(F[k][0]).value.trim();
  // shortcut: opens the visitor's email app, swap for a form service when you want messages delivered directly.
  const a = document.createElement('a'); a.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Inquiry from ' + v('name'))}&body=${encodeURIComponent(v('msg') + '\n\n' + v('name') + '\n' + v('email'))}`; a.click();
  $('#status').textContent = `${t('sent')} ${SITE.email}`;
});

// ── Footer: spark ring ──
{
  const cv = $('#ring'), c = cv.getContext('2d'), d = Math.min(2, devicePixelRatio || 1), R = 69; cv.width = cv.height = 280 * d; c.setTransform(d, 0, 0, d, 140 * d, 140 * d);
  const spark = s => Object.assign(s, { a: Math.random() * 6.283, r: R + (Math.random() - .4) * 5, v: .012 + Math.random() * .02, o: Math.random() ** 2 * .85, life: 0, max: 24 + Math.random() * 60, l: 4 + Math.random() * 10, w: .6 + Math.random() * 1.2 });
  const S = Array.from({ length: 300 }, () => { const s = spark({}); s.life = Math.random() * s.max; s.r += s.o * s.life; return s; });
  whileVisible(cv, (now, dt) => {
    const k = dt / 16; c.clearRect(-140, -140, 280, 280);
    const g = c.createRadialGradient(0, 0, 10, 0, 0, R + 24); g.addColorStop(0, '#120704'); g.addColorStop(.62, '#1c0b04'); g.addColorStop(.74, '#7a3206'); g.addColorStop(1, '#7a320600'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R + 24, 0, 7); c.fill();
    c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    for (const s of S) {
      s.life += k; if (s.life > s.max) spark(s); s.a += s.v * k; s.r += s.o * k;
      const f = 1 - s.life / s.max, da = s.l / s.r; c.strokeStyle = `hsla(${28 + f * 18},100%,${52 + f * 24}%,${f * .9})`; c.lineWidth = s.w;
      c.beginPath(); c.moveTo(Math.cos(s.a) * s.r, Math.sin(s.a) * s.r); c.lineTo(Math.cos(s.a + da) * (s.r - s.o * 3), Math.sin(s.a + da) * (s.r - s.o * 3)); c.stroke();
    }
    c.shadowColor = '#ff9a1f'; c.shadowBlur = 14 * d; c.strokeStyle = '#ffd98a'; c.lineWidth = 2.6; c.beginPath(); c.arc(0, 0, R + Math.sin(now / 160) * .6, 0, 7); c.stroke(); c.shadowBlur = 0; c.globalCompositeOperation = 'source-over';
  });
}
$('#jet').addEventListener('click', () => { const j = $('#jet'); j.classList.add('go'); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); setTimeout(() => j.classList.remove('go'), 1800); });

// ── Nav, theme, language, scroll ──
const nav = $('#nav'); let pinned = false;
const fold = () => nav.classList.toggle('min', scrollY > 90 && !pinned && !nav.matches(':hover') && !nav.contains(document.activeElement?.matches(':focus-visible') ? document.activeElement : null));
nav.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') fold(); }); nav.addEventListener('pointerleave', () => setTimeout(fold, 250)); nav.addEventListener('focusin', fold); nav.addEventListener('focusout', () => setTimeout(fold));
$('#dots').addEventListener('click', () => { pinned = true; fold(); }); document.addEventListener('pointerdown', e => { if (!nav.contains(e.target)) { pinned = false; fold(); } });
const secs = ['work', 'skills', 'about'].map(id => [$('#' + id), $(`#nav nav a[href="#${id}"]`)]);
let queued = false, lastY = 0;
function onScroll() {
  queued = false; $('#progress').style.transform = `scaleX(${scrollY / Math.max(1, root.scrollHeight - innerHeight)})`;
  if (Math.abs(scrollY - lastY) > 240) { pinned = false; lastY = scrollY; }
  fold(); fly(); secs.forEach(([s, a]) => { const r = s.getBoundingClientRect(); a.classList.toggle('on', r.top < innerHeight * .4 && r.bottom > innerHeight * .4); });
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });

if (store.get('mode') === 'light') root.dataset.mode = 'light';
$('#mode').addEventListener('click', () => {
  const flip = () => { root.dataset.mode = root.dataset.mode === 'dark' ? 'light' : 'dark'; store.set('mode', root.dataset.mode); drawSnake(0); };
  if (calm || !document.startViewTransition) return flip();
  const r = $('#mode').getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  document.startViewTransition(flip).ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${Math.hypot(Math.max(x, innerWidth - x), innerHeight)}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
});
addEventListener('pointermove', e => { root.style.setProperty('--ex', (e.clientX / innerWidth - .5) * 4 + 'px'); root.style.setProperty('--ey', (e.clientY / innerHeight - .5) * 3 + 'px'); }, { passive: true });
$('#cv').addEventListener('click', e => { if (SITE.cv) return; e.preventDefault(); toast(t('noCv')); }); if (SITE.cv) $('#cv').href = SITE.cv;
$('#holder').addEventListener('click', () => $('#contact').scrollIntoView());

$('#belt').innerHTML = [...SITE.marquee, ...SITE.marquee].map((n, i) => `<li${i >= SITE.marquee.length ? ' aria-hidden="true"' : ''}>${icon(n)}${n.replace(' CSS', '')}</li>`).join('');
segment('#lang', v => { if (v === lang) return; lang = v; store.set('lang', v); render(); })(lang);
segment('#filter', v => { if (v === filter) return; filter = v; drawGrid(); measure(); });
segment('#view', v => { $('#cards').hidden = v === 'globe'; $('#cards').style.display = v === 'globe' ? 'none' : ''; $('#globe').hidden = v !== 'globe'; if (v === 'globe') startGlobe(); measure(); });
render(); onScroll();
nav.style.setProperty('--minw', $('.brand').offsetWidth + 82 + 'px');
let rs; new ResizeObserver(() => { clearTimeout(rs); rs = setTimeout(() => { $$('.seg').forEach(thumb); word(true); nav.style.setProperty('--minw', $('.brand').offsetWidth + 82 + 'px'); measure(); }, 80); }).observe(document.body);
document.fonts?.ready.then(() => { $$('.seg').forEach(thumb); nav.style.setProperty('--minw', $('.brand').offsetWidth + 82 + 'px'); measure(); });
}
