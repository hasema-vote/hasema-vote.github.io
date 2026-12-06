import { SUPABASE_URL, SUPABASE_KEY } from './config.js';
import { LANGS, FLAG, NATIVE, RTL, S, detect, fmt, NAMES } from './i18n.js';
import './extra.js';
import './nav-i18n.js';
import './support-i18n.js';
import { NUMS } from './numbers-i18n.js';

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const DID_KEY = 'did.v1';
const did = (() => {
  try { const k = localStorage.getItem(DID_KEY); if (k) return k; } catch (e) {}
  const gen = () => (crypto && crypto.randomUUID) ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16); });
  const v = gen();
  try { localStorage.setItem(DID_KEY, v); } catch (e) {}
  return v;
})();
try { Promise.resolve(sb.rpc('track_visit', { p_device: did })).catch(() => {}); } catch (e) {}
const root = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const img = f => `img/${f}`;
const football = [
  { id: 'messi-ronaldo', a: { key: 'messi', img: img('messi.jpg'), sub: 'argentina' }, b: { key: 'ronaldo', img: img('ronaldo2.jpg'), sub: 'portugal' } },
  { id: 'real-barca', a: { key: 'real', img: img('real.png'), logo: true, sub: 'spain' }, b: { key: 'barca', img: img('barca.png'), logo: true, sub: 'spain' } },
  { id: 'ahly-zamalek', a: { key: 'ahly', img: img('ahly.png'), logo: true, sub: 'egypt' }, b: { key: 'zamalek', img: img('zamalek.png'), logo: true, sub: 'egypt' } },
];
const games = [{ id: 'pubg-ff', a: { key: 'pubg', img: img('pubg.png'), logo: true, wide: true }, b: { key: 'ff', img: img('ff.png'), logo: true, wide: true } }];
const food = [{ id: 'vanilla-choc', a: { key: 'vanilla', img: img('vanilla.png') }, b: { key: 'chocolate', img: img('chocolate.png') } }];
const DEFAULT_SECS = [{ id: 'football', name: 'عالم الكورة', pos: 10 }, { id: 'games', name: 'الألعاب', pos: 20 }, { id: 'food', name: 'الأكلات والمشروبات', pos: 30 }];
const builtins = {}; [...football, ...games, ...food].forEach(c => { builtins[c.id] = c; });
let secs = DEFAULT_SECS.slice();
let tabs = [];
let sections = { football: [], games: [], food: [] };
const secLabel = id => (S[id] ? t(id) : ((secs.find(x => x.id === id) || {}).name || id));
function buildTabs() { tabs = secs.map((s, i) => ({ to: i === 0 ? '/' : '/' + s.id, key: s.id })); }
async function loadSections() {
  const { data, error } = await sb.from('sections').select('id,name,pos,published').eq('published', true).order('pos');
  if (!error && data && data.length) { secs = data.map(r => ({ id: r.id, name: r.name, pos: Number(r.pos) || 0 })); sections = {}; secs.forEach(s => { sections[s.id] = []; }); }
  buildTabs();
}
function applyRows(rows) {
  const out = {}; secs.forEach(s => { out[s.id] = []; });
  rows.slice().sort((x, y) => x.pos - y.pos).forEach(r => {
    if (!out[r.section]) return;
    if (r.builtin && builtins[r.id]) out[r.section].push(builtins[r.id]);
    else if (!r.builtin && r.a_name && r.b_name) out[r.section].push({ id: r.id, a: { key: 'x', text: r.a_name, img: r.a_img || null }, b: { key: 'x', text: r.b_name, img: r.b_img || null } });
  });
  sections = out;
}
async function loadComparisons() {
  const { data, error } = await sb.from('comparisons').select('id,section,pos,a_name,b_name,a_img,b_img,builtin,published').eq('published', true);
  if (!error && data) applyRows(data);
}
let imgCredits = [];
async function loadImageCredits() {
  const { data, error } = await sb.from('comparisons').select('id,a_name,b_name,a_img,a_img_src,a_img_credit,b_img,b_img_src,b_img_credit').eq('published', true);
  if (!error && data) imgCredits = data.filter(r => r.a_img || r.b_img);
}
const hostOf = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return 'link'; } };
function imageCredits() {
  if (!imgCredits.length) return '';
  const line = (tone, name, src, credit) => `<p class="cred-line"><strong>${esc(name || '')} (${tone}):</strong> ${esc(t('credSrc'))} ${src ? `<a href="${esc(src)}" rel="noopener">${esc(hostOf(src))}</a>` : '<span>غير مسجل / not recorded</span>'} · ${esc(t('credLic'))} ${credit ? esc(credit) : '<span>غير مسجل / not recorded</span>'}</p>`;
  return `<h2>صور المقارنات / Comparison images</h2>${imgCredits.map(r => [r.a_img ? line('أحمر', r.a_name, r.a_img_src, r.a_img_credit) : '', r.b_img ? line('أزرق', r.b_name, r.b_img_src, r.b_img_credit) : ''].join('')).join('')}`;
}

const st = {
  session: null, mine: {}, pending: {}, results: {}, busy: false, authMsg: '', saveMsg: {},
  theme: localStorage.getItem('theme.v1') || 'system',
  pref: localStorage.getItem('lang.v1') || 'auto',
  langOpen: false, email: '', pass: '',
  welcome: (() => { try { return localStorage.getItem('welcome.v1') !== '1'; } catch (e) { return true; } })(),
};
const closeWelcome = () => { st.welcome = false; try { localStorage.setItem('welcome.v1', '1'); } catch (e) {} render(); };
const lang = () => (st.pref !== 'auto' && LANGS.includes(st.pref)) ? st.pref : detect();
const t = (k, v = {}) => fmt(S[k][lang()], v);
const n = k => NAMES[k][lang()];
const nm = s => (s.text != null ? s.text : n(s.key));
const route = () => { const h = location.hash.replace(/^#/, '') || '/'; return tabs.find(x => x.to === h) || tabs[0] || { to: '/', key: 'football' }; };
function parseRoute() {
  const h = location.hash.replace(/^#/, '') || '/';
  if (h === '/credits') return { name: 'credits' };
  if (h === '/sections') return { name: 'sections' };
  if (h === '/me') return { name: 'me' };
  if (h === '/account') return { name: 'account' };
  if (h === '/support') return { name: 'support' };
  if (h === '/support/idea') return { name: 'sform', kind: 'idea' };
  if (h === '/support/problem') return { name: 'sform', kind: 'problem' };
  if (h === '/support/faq') return { name: 'faq' };
  let m = h.match(/^\/s\/([^/]+)$/); if (m) return { name: 'section', id: decodeURIComponent(m[1]) };
  m = h.match(/^\/c\/([^/]+)$/); if (m) return { name: 'cmp', id: decodeURIComponent(m[1]) };
  if (h === '/' || h === '') return { name: 'home' };
  const legacy = secs.find(x => '/' + x.id === h); if (legacy) return { name: 'section', id: legacy.id };
  return { name: 'home' };
}
const allCmps = () => secs.flatMap(s => (sections[s.id] || []).map(c => ({ c, sec: s.id })));
const findCmp = id => { const x = allCmps().find(y => y.c.id === id); return x || null; };
const cmpTitle = c => `${nm(c.a)} × ${nm(c.b)}`;
let totals = {};
async function loadTotals() {
  try { const { data, error } = await sb.rpc('comparison_totals'); if (!error && data) { const o = {}; data.forEach(r => { o[r.comparison_id] = Number(r.total); }); totals = o; } } catch (e) {}
}

function applyTheme() {
  const dark = st.theme === 'dark' || (st.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-cmp-theme', dark ? 'dark' : 'light');
  document.documentElement.lang = lang();
  document.documentElement.dir = RTL.includes(lang()) ? 'rtl' : 'ltr';
  document.title = 'المقارنة الحاسمة - The Decisive Comparison';
}

async function loadMine() {
  st.mine = {}; st.results = {};
  const { data } = await sb.rpc('my_votes', { p_device: did });
  (data || []).forEach(r => { st.mine[r.comparison_id] = r.choice; });
  await Promise.all(Object.keys(st.mine).map(loadResult));
}
async function loadResult(cid) {
  const { data, error } = await sb.rpc('get_results', { cid, p_device: did });
  if (!error && data) { const o = { a: 0, b: 0, both: 0, none: 0 }; data.forEach(r => { o[r.choice] = Number(r.n); }); st.results[cid] = o; }
}

function side(s, tone, on) {
  const emblem = s.img ? `<span class="cmp-emblem${s.logo ? ' is-logo' : ''}${s.wide ? ' is-wide' : ''}"><img src="${s.img}" alt="${esc(nm(s))}"></span>` : '';
  return `<div class="cmp-side cmp-${tone}${on ? ' is-on' : ''}">${emblem}<span class="cmp-name">${esc(nm(s))}</span>${s.sub ? `<span class="cmp-sub">${esc(n(s.sub))}</span>` : ''}${on ? `<span class="cmp-tick">${t('tick')}</span>` : ''}</div>`;
}
function resultsBlock(c) {
  const r = st.results[c.id] || { a: 0, b: 0, both: 0, none: 0 };
  const tot = r.a + r.b + r.both + r.none || 1;
  const rows = [['a', nm(c.a)], ['b', nm(c.b)], ['both', t('both')], ['none', t('neither')]];
  return `<div class="cmp-res">${rows.map(([k, name]) => { const p = Math.round(r[k] * 100 / tot); return `<div class="cmp-bar"><span>${esc(name)}</span><span class="cmp-track"><span class="cmp-fill cmp-fill-${k}" style="width:${p}%"></span></span><b dir="ltr">${r[k]} · ${p}%</b></div>`; }).join('')}<p class="cmp-note">${esc(t('votesTotal', { n: r.a + r.b + r.both + r.none }))}</p></div>`;
}
function numbersCard(c) {
  const rows = NUMS[c.id]; if (!rows) return '';
  const r = st.results[c.id] || { a: 0, b: 0, both: 0, none: 0 };
  const tot = r.a + r.b + r.both + r.none;
  let wa = 0, wb = 0; rows.forEach(([, x, y]) => { if (x > y) wa++; else if (y > x) wb++; });
  const numChip = wa === wb ? t('numTie') : t('numNums', { name: nm(wa > wb ? c.a : c.b), w: Math.max(wa, wb), n: rows.length });
  const peopleChip = (tot && r.a !== r.b) ? `<span class="num-chip">${esc(t('numPeople', { name: nm(r.a > r.b ? c.a : c.b), pct: Math.round(Math.max(r.a, r.b) * 100 / tot) }))}</span>` : '';
  return `<div class="num-card"><div class="num-head"><span class="num-badge" aria-hidden="true">🏆</span><div><b>${esc(t('numTitle'))}</b><span>${esc(t('numSub'))}</span></div></div>
  <table class="num-tbl"><thead><tr><th></th><th class="num-red">${esc(nm(c.a))}</th><th class="num-blue">${esc(nm(c.b))}</th></tr></thead><tbody>${rows.map(([k, x, y]) => `<tr><th scope="row">${esc(t(k))}</th><td dir="ltr" class="${x > y ? 'num-win num-red' : ''}">${x}</td><td dir="ltr" class="${y > x ? 'num-win num-blue' : ''}">${y}</td></tr>`).join('')}</tbody></table>
  <div class="num-chips">${peopleChip}<span class="num-chip">${esc(numChip)}</span></div></div>`;
}
function compare(c) {
  const locked = st.mine[c.id];
  const cur = locked || st.pending[c.id];
  const dis = k => (locked && locked !== k) ? ' disabled' : '';
  const label = cur ? { a: nm(c.a), b: nm(c.b), both: t('both'), none: t('neither') }[cur] : '';
  const btn = (k, cls, txt) => `<button type="button" class="${cls}${cur === k ? ' is-on' : ''}" data-pick="${c.id}|${k}" aria-pressed="${cur === k}"${dis(k)}>${esc(txt)}</button>`;
  const res = locked ? resultsBlock(c) : '';
  return `<section class="cmp" aria-label="${esc(nm(c.a))} / ${esc(nm(c.b))}">
    <div class="cmp-row">${side(c.a, 'red', cur === 'a')}<span class="cmp-vs" dir="ltr">VS</span>${side(c.b, 'blue', cur === 'b')}</div>
    <div class="cmp-row cmp-btns">${btn('a', 'cmp-pick cmp-red', t('pick', { name: nm(c.a) }))}<span aria-hidden="true"></span>${btn('b', 'cmp-pick cmp-blue', t('pick', { name: nm(c.b) }))}</div>
    <div class="cmp-extra">${btn('both', 'cmp-pill', t('both'))}${btn('none', 'cmp-pill', t('neither'))}</div>
    ${(!locked && st.pending[c.id]) ? `<div class="cmp-confirm"><button type="button" class="btn" data-confirm="${c.id}"${st.busy ? ' disabled' : ''}>${t('confirm')}</button></div>` : ''}
    ${st.saveMsg[c.id] ? `<p class="msg" role="alert">${esc(st.saveMsg[c.id])}</p>` : ''}
    ${locked ? `<p class="cmp-done" role="status">${esc(st.session ? t('locked', { label }) : t('lockedDevice', { label }))}</p>${res}${numbersCard(c)}` : ''}
  </section>`;
}
function credits() {
  const lic = 'https://creativecommons.org/licenses/by/4.0/';
  const row = (key, by, src, chg) => `<p class="cred-line"><strong>${t('credTitle')} · ${esc(n(key))}:</strong> ${t('credBy')} ${by} · ${t('credLic')} <a href="${lic}" rel="noopener">CC BY 4.0</a> · ${t('credSrc')} <a href="${src}" rel="noopener">Wikimedia Commons</a> · ${t(chg)}</p>`;
  return `<footer class="cred" aria-label="${t('credTitle')}">${row('messi', '<a href="https://commons.wikimedia.org/wiki/File:Lionel-Messi-Argentina-2022-FIFA-World-Cup.jpg" rel="noopener">Hossein Zohrevand</a> / <a href="https://www.tasnimnews.ir" rel="noopener">Tasnim News Agency</a>', 'https://commons.wikimedia.org/wiki/File:Lionel-Messi-Argentina-2022-FIFA-World-Cup.jpg', 'credChg1')}${row('ronaldo', '<a href="https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo_benched.jpg" rel="noopener">Jahrenvisuals</a>', 'https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo_benched.jpg', 'credChg2')}</footer>`;
}
const L = (h, x) => `<a href="${h}" rel="noopener">${x}</a>`;
function marks(to) {
  const w = to === '/' ? [L('https://en.wikipedia.org/wiki/File:Real_Madrid_CF.svg', 'Real Madrid'), L('https://en.wikipedia.org/wiki/File:FC_Barcelona_(crest).svg', 'Barcelona'), L('https://en.wikipedia.org/wiki/File:Al_Ahly_SC_logo.svg', 'Al Ahly'), L('https://en.wikipedia.org/wiki/File:Zamalek_SC_logo.svg', 'Zamalek')]
    : to === '/games' ? [L('https://commons.wikimedia.org/wiki/File:PUBG_Mobile_simple_logo_black.png', 'PUBG Mobile'), L('https://en.wikipedia.org/wiki/File:Free_Fire_New_Logo.svg', 'Free Fire')] : null;
  const src = (to === '/' || to === '/football') ? `<p class="cred-line">${esc(t('numSrc'))}</p>` : '';
  return (w ? `<p class="cred-line">${t('marks')} ${w.join(' · ')}</p>` : '') + src;
}
function authBox() {
  if (st.session) return `<div class="auth"><p>${esc(t('signedAs', { email: st.session.user.email }))}</p><div class="auth-btns"><button type="button" class="btn ghost" data-act="logout">${t('logout')}</button></div></div>`;
  return `<div class="auth" id="auth"><p>${t('notice')}</p>
<div class="auth-btns"><button type="button" class="btn gbtn" data-act="google" style="background:#fff;color:#222;border:2px solid #cfd5df"${st.busy ? ' disabled' : ''}><b style="color:#4285f4">G</b> الدخول بجوجل</button></div><p class="note note-rec">${esc(t('guestRec'))}</p><p class="note">${esc(t('guestNote'))}</p><p class="note">— أو —</p>
    <form class="auth-form" data-act="login-form" novalidate>
      <input type="email" name="email" autocomplete="email" placeholder="${esc(t('email'))}" aria-label="${esc(t('email'))}" value="${esc(st.email)}" dir="ltr">
      <input type="password" name="password" autocomplete="current-password" placeholder="${esc(t('password'))}" aria-label="${esc(t('password'))}" dir="ltr">
    </form>
    <div class="auth-btns"><button type="button" class="btn" data-act="login"${st.busy ? ' disabled' : ''}>${t('login')}</button><button type="button" class="btn ghost" data-act="signup"${st.busy ? ' disabled' : ''}>${t('signup')}</button></div>
    ${st.authMsg ? `<p class="msg" role="alert">${esc(st.authMsg)}</p>` : ''}<p class="note">${t('privacy')} <a href="privacy.html">سياسة الخصوصية / Privacy</a></p></div>`;
}
function creditsPage() {
  const allMarks = [L('https://en.wikipedia.org/wiki/File:Real_Madrid_CF.svg', 'Real Madrid'), L('https://en.wikipedia.org/wiki/File:FC_Barcelona_(crest).svg', 'Barcelona'), L('https://en.wikipedia.org/wiki/File:Al_Ahly_SC_logo.svg', 'Al Ahly'), L('https://en.wikipedia.org/wiki/File:Zamalek_SC_logo.svg', 'Zamalek'), L('https://commons.wikimedia.org/wiki/File:PUBG_Mobile_simple_logo_black.png', 'PUBG Mobile'), L('https://en.wikipedia.org/wiki/File:Free_Fire_New_Logo.svg', 'Free Fire')];
  return `<p><a href="#/">&larr; ${t('title')}</a></p><h1>حقوق الصور / Photo credits</h1>${credits()}${imageCredits()}<p class="cred-line">${t('marks')} ${allMarks.join(' · ')}</p><p class="cred-line">${esc(t('numSrc'))}</p>`;
}
function welcomeBox() {
  if (!st.welcome) return '';
  return `<div class="welcome-wrap" id="welcome" role="dialog" aria-modal="true" aria-labelledby="welcome-t">
    <div class="welcome">
      <h2 id="welcome-t">${esc(t('welcome'))}</h2>
      <p>${esc(t('idea'))}</p>
      <ul class="welcome-list"><li>${esc(t('w1'))}</li><li>${esc(t('w2'))}</li></ul>
      <p class="welcome-sign">${esc(t('signed'))}</p>
      <button type="button" class="btn" data-act="welcome-ok">${esc(t('gotIt'))}</button>
    </div>
  </div>`;
}
const ICONS = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
  sections: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  me: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4.5a3 3 0 0 0 3 4M17 6h2.5a3 3 0 0 1-3 4"/><path d="M12 14v3.5M8.5 20h7M9.5 17.5h5"/>',
  support: '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/>',
  account: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/>',
};
const icon = k => `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>`;
function botbar(active) {
  const items = [['home', '/', 'navHome'], ['sections', '/sections', 'navSections'], ['me', '/me', 'navResults'], ['account', '/account', 'navAccount'], ['support', '/support', 'navSupport']];
  return `<nav class="botbar" aria-label="${esc(t('mainNav'))}">${items.map(([k, to, lbl]) => `<a href="#${to}"${active === k ? ' aria-current="page" class="is-on"' : ''}>${icon(k)}<span>${esc(t(lbl))}</span></a>`).join('')}</nav>`;
}
const ART = {
  football: '<defs><linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb4f2"/><stop offset="1" stop-color="#cfeaff"/></linearGradient></defs><rect width="400" height="150" fill="url(#gsky)"/><rect y="62" width="400" height="88" fill="#2f9e4f"/><g fill="#38b25b"><rect y="62" width="400" height="14"/><rect y="90" width="400" height="16"/><rect y="122" width="400" height="28"/></g><path d="M0 62h400" stroke="#fff" stroke-width="2" opacity=".8"/><ellipse cx="200" cy="106" rx="70" ry="22" fill="none" stroke="#fff" stroke-width="2" opacity=".85"/><ellipse cx="226" cy="124" rx="26" ry="5" fill="#000" opacity=".22"/><circle cx="220" cy="100" r="26" fill="#fff" stroke="#222" stroke-width="2"/><path d="M220 86l12 9-4.6 14h-14.8l-4.6-14z" fill="#222"/><path d="M220 74v12M232 95l13-4M227.4 109l8 11M212.6 109l-8 11M208 95l-13-4" stroke="#222" stroke-width="2"/>',
  games: '<defs><linearGradient id="ggm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b2a8f"/><stop offset="1" stop-color="#8a3fd1"/></linearGradient></defs><rect width="400" height="150" fill="url(#ggm)"/><g fill="#fff" opacity=".18"><circle cx="40" cy="30" r="3"/><circle cx="350" cy="40" r="4"/><circle cx="90" cy="120" r="2.5"/><circle cx="330" cy="115" r="3"/><circle cx="300" cy="20" r="2"/></g><ellipse cx="200" cy="128" rx="88" ry="8" fill="#000" opacity=".25"/><path d="M140 52h120c28 0 46 22 52 52 3 14-4 24-16 22-10-1-16-10-24-22-6-8-12-10-22-10h-80c-10 0-16 2-22 10-8 12-14 21-24 22-12 2-19-8-16-22 6-30 24-52 52-52z" fill="#2b2d3a" stroke="#14151c" stroke-width="2"/><path d="M143 56h114" stroke="#fff" opacity=".18" stroke-width="3" stroke-linecap="round"/><path d="M150 76v18M141 85h18" stroke="#e8e8f0" stroke-width="5" stroke-linecap="round"/><circle cx="256" cy="74" r="5.5" fill="#4dd0e1"/><circle cx="270" cy="86" r="5.5" fill="#ef5350"/><circle cx="242" cy="86" r="5.5" fill="#66bb6a"/><circle cx="256" cy="98" r="5.5" fill="#ffd54f"/><circle cx="184" cy="98" r="9" fill="#1b1c25"/><circle cx="216" cy="98" r="9" fill="#1b1c25"/>',
  food: '<defs><linearGradient id="gfd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9c9"/><stop offset="1" stop-color="#ffc98f"/></linearGradient></defs><rect width="400" height="150" fill="url(#gfd)"/><ellipse cx="200" cy="138" rx="150" ry="7" fill="#7a4a1d" opacity=".2"/><g><path d="M96 60h72l-8 62a8 8 0 0 1-8 7h-40a8 8 0 0 1-8-7z" fill="#f2fbff" stroke="#8fb8cf" stroke-width="3"/><path d="M101 78h62l-6.5 44a6 6 0 0 1-6 5h-37a6 6 0 0 1-6-5z" fill="#ff9f1c"/><ellipse cx="132" cy="78" rx="31" ry="5" fill="#ffb84d"/><circle cx="118" cy="96" r="3" fill="#fff" opacity=".7"/><circle cx="141" cy="108" r="2.5" fill="#fff" opacity=".7"/><circle cx="127" cy="114" r="2" fill="#fff" opacity=".6"/><path d="M152 28l-12 50" stroke="#e63946" stroke-width="8" stroke-linecap="round"/><path d="M152 28l-12 50" stroke="#ff7b7b" stroke-width="3" stroke-linecap="round"/><circle cx="96" cy="62" r="12" fill="#ffe066" stroke="#e0b800" stroke-width="2"/><path d="M96 50v24M84 62h24M87 53l18 18M105 53l-18 18" stroke="#e0b800" stroke-width="1.4" opacity=".65"/></g><g><path d="M222 78c0-26 20-40 50-40s50 14 50 40z" fill="#d9903d" stroke="#a8631d" stroke-width="2.5"/><g fill="#fff3d6"><ellipse cx="250" cy="52" rx="3" ry="1.8"/><ellipse cx="272" cy="46" rx="3" ry="1.8"/><ellipse cx="293" cy="54" rx="3" ry="1.8"/><ellipse cx="262" cy="62" rx="3" ry="1.8"/><ellipse cx="284" cy="65" rx="3" ry="1.8"/></g><path d="M218 80q8 8 16 0t16 0 16 0 16 0 16 0 16 0 8 0v6H218z" fill="#6cc04a" stroke="#3f8f2a" stroke-width="1.5"/><rect x="222" y="86" width="100" height="9" fill="#d62839" rx="3"/><path d="M222 95h100l-6 8h-88z" fill="#ffc83d"/><rect x="224" y="101" width="96" height="13" rx="6" fill="#5b3220" stroke="#3a1f12" stroke-width="2"/><path d="M222 116h100c0 12-10 18-26 18h-48c-16 0-26-6-26-18z" fill="#d9903d" stroke="#a8631d" stroke-width="2.5"/></g>',
  other: '<defs><linearGradient id="gge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d62839"/><stop offset="1" stop-color="#1f5fd1"/></linearGradient></defs><rect width="400" height="150" fill="url(#gge)"/><text x="200" y="98" text-anchor="middle" font-size="64" font-weight="800" fill="#fff" font-family="sans-serif" direction="ltr">VS</text>',
};
const art = id => `<svg class="art" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">${ART[id] || ART.other}</svg>`;
function toolsBar() {
  const cur = lang();
  return `<div class="cmp-tools">
      <button type="button" class="cmp-lang-btn" data-act="lang" aria-expanded="${st.langOpen}"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.8 2.6 4.2 5.8 4.2 9.5s-1.4 6.9-4.2 9.5c-2.8-2.6-4.2-5.8-4.2-9.5S9.2 5.1 12 2.5z"/></svg><span>${t('language')}</span><span class="cmp-flag" aria-hidden="true">${FLAG[cur]}</span></button>
      <div class="cmp-theme" role="group" aria-label="${t('themeAria')}">${['system', 'light', 'dark'].map(k => `<button type="button" data-theme="${k}" aria-pressed="${st.theme === k}" class="${st.theme === k ? 'is-on' : ''}">${t(k)}</button>`).join('')}</div>
    </div>
  ${st.langOpen ? `<div class="cmp-langs" role="group" aria-label="${t('language')}">${LANGS.map(k => `<button type="button" data-lang="${k}" lang="${k}" dir="${RTL.includes(k) ? 'rtl' : 'ltr'}" aria-pressed="${cur === k}" class="${cur === k ? 'is-on' : ''}"><span class="cmp-flag" aria-hidden="true">${FLAG[k]}</span><span>${NATIVE[k]}</span></button>`).join('')}</div>` : ''}`;
}
const cntLine = c => (totals[c.id] != null ? t('votesN', { n: totals[c.id] }) : '');
function homePage() {
  const blocks = secs.map(s => { const list = sections[s.id] || []; return list.length ? `<h2>${esc(secLabel(s.id))}</h2><div class="cmp-list">${list.map(compare).join('')}</div>` : ''; }).join('');
  return `<h1>${t('title')}</h1><p class="idea-box">${esc(t('homeIdea'))}</p><p class="intro">${t('intro')}</p>${toolsBar()}${st.session ? '' : `<p class="note guest-hint">${esc(t('guestHint'))} <a href="#/account">${esc(t('navAccount'))}</a></p>`}${blocks}`;
}
function sectionsPage() {
  return `<h1>${esc(t('sectionsTitle'))}</h1><p class="intro">${esc(t('sectionsIntro'))}</p><div class="sec-grid">${secs.map(s => `<a class="sec-card" href="#/s/${encodeURIComponent(s.id)}">${art(s.id)}<span class="sec-meta"><b>${esc(secLabel(s.id))}</b><span>${esc(t('cmpsN', { n: (sections[s.id] || []).length }))}</span></span></a>`).join('')}</div>`;
}
function sectionPage(id) {
  const s = secs.find(x => x.id === id); if (!s) return sectionsPage();
  const list = sections[id] || [];
  return `<p class="backlink"><a href="#/sections">&larr; ${esc(t('navSections'))}</a></p><div class="sec-banner">${art(id)}</div><h1>${esc(secLabel(id))}</h1>${list.length ? `<ul class="cmp-rows">${list.map(c => `<li><a href="#/c/${encodeURIComponent(c.id)}"><span class="row-t"><b>${esc(cmpTitle(c))}</b><span>${esc(cntLine(c))}</span></span>${st.mine[c.id] ? `<span class="row-badge">${esc(t('votedBadge'))}</span>` : `<span class="row-go">${esc(t('openVote'))}</span>`}</a></li>`).join('')}</ul>` : `<p class="intro">${esc(t('noneInSection'))}</p>`}`;
}
function cmpPage(id) {
  const f = findCmp(id); if (!f) return sectionsPage();
  return `<p class="backlink"><a href="#/s/${encodeURIComponent(f.sec)}">&larr; ${esc(secLabel(f.sec))}</a></p><div class="cmp-list">${compare(f.c)}</div>`;
}
function mePage() {
  const done = allCmps().filter(x => st.mine[x.c.id]);
  const labelOf = (c, k) => ({ a: nm(c.a), b: nm(c.b), both: t('both'), none: t('neither') }[k]);
  const body = done.length ? `<div class="cmp-list">${done.map(({ c }) => `<section class="cmp my-card"><h2>${esc(cmpTitle(c))}</h2><p class="cmp-done">${esc(t('yourChoice', { label: labelOf(c, st.mine[c.id]) }))}</p>${resultsBlock(c)}</section>`).join('')}</div>` : `<p class="intro">${esc(t('myEmpty'))}</p><p><a class="btn linkbtn" href="#/sections">${esc(t('myGoto'))}</a></p>`;
  return `<h1>${esc(t('myTitle'))}</h1>${body}`;
}
function accountPage() {
  return `<h1>${esc(t('accountTitle'))}</h1>${authBox()}${toolsBar()}<footer class="cred"><p class="cred-line"><a href="#/credits">حقوق الصور / Photo credits</a></p></footer><p class="terms-link"><a href="terms.html">${esc(t('termsLink'))}</a></p>`;
}

const SUPCATS = { idea: ['feature', 'improve', 'other'], problem: ['login', 'vote', 'other'] };
const CATLBL = { feature: 'catFeature', improve: 'catImprove', other: 'catOther', login: 'catLogin', vote: 'catVote' };
st.sup = { idea: { cat: '', text: '', msg: '', ok: false, busy: false }, problem: { cat: '', text: '', msg: '', ok: false, busy: false } };
function supportPage() {
  const card = (to, ico, k, sub) => `<a class="sec-card sup-card" href="#${to}"><span class="sup-ico" aria-hidden="true">${ico}</span><span class="sup-t"><b>${esc(t(k))}</b><span>${esc(t(sub))}</span></span><span class="sup-arrow" aria-hidden="true">&rsaquo;</span></a>`;
  return `<h1>${esc(t('supTitle'))}</h1><p class="intro">${esc(t('supIntro'))}</p><div class="sup-list">${card('/support/idea', '💡', 'supIdea', 'supIdeaSub')}${card('/support/problem', '🛠️', 'supProblem', 'supProbSub')}${card('/support/faq', '❓', 'supFaq', 'supFaqSub')}</div>`;
}
function formPage(kind) {
  const f = st.sup[kind];
  const req = f.cat === 'other';
  const head = kind === 'idea' ? 'supIdea' : 'supProblem', help = kind === 'idea' ? 'ideaHelp' : 'probHelp';
  if (f.ok) return `<p class="backlink"><a href="#/support">&larr; ${esc(t('supTitle'))}</a></p><h1>${esc(t(head))}</h1><p class="cmp-done" role="status">${esc(t('thanks'))}</p>`;
  return `<p class="backlink"><a href="#/support">&larr; ${esc(t('supTitle'))}</a></p><h1>${esc(t(head))}</h1><p class="intro">${esc(t(help))}</p>
  <div class="sup-cats" role="group" aria-label="${esc(t(help))}">${SUPCATS[kind].map(c => `<button type="button" class="cmp-pill${f.cat === c ? ' is-on' : ''}" data-supcat="${kind}|${c}" aria-pressed="${f.cat === c}">${esc(t(CATLBL[c]))}</button>`).join('')}</div>
  <label class="sup-lbl" for="supmsg">${esc(t(req ? 'descReq' : 'descOpt'))}</label>
  <textarea id="supmsg" name="supmsg" data-supkind="${kind}" rows="5" maxlength="1000" class="sup-ta">${esc(f.text)}</textarea>
  ${f.msg ? `<p class="msg" role="alert">${esc(f.msg)}</p>` : ''}
  <div class="cmp-confirm"><button type="button" class="btn" data-supsend="${kind}"${f.busy ? ' disabled' : ''}>${esc(t('send'))}</button></div>`;
}
function faqPage() {
  return `<p class="backlink"><a href="#/support">&larr; ${esc(t('supTitle'))}</a></p><h1>${esc(t('supFaq'))}</h1><div class="faq">${[1, 2, 3, 4].map(i => `<details class="faq-i"><summary>${esc(t('faqQ' + i))}</summary><p>${esc(t('faqA' + i))}</p></details>`).join('')}</div>`;
}
root.addEventListener('input', e => { const ta = e.target; if (ta && ta.dataset && ta.dataset.supkind) { const f = st.sup[ta.dataset.supkind]; f.text = ta.value; if (f.msg) { f.msg = ''; } } });
root.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.supcat) { const [k, c] = b.dataset.supcat.split('|'); st.sup[k].cat = c; st.sup[k].msg = ''; return render(); }
  if (b.dataset.supsend) {
    const k = b.dataset.supsend, f = st.sup[k];
    if (f.busy) return;
    const ta = root.querySelector('#supmsg'); if (ta) f.text = ta.value;
    const txt = (f.text || '').trim();
    if (!f.cat) { f.msg = t('needCat'); return render(); }
    if (f.cat === 'other' && !txt) { f.msg = t('needDesc'); return render(); }
    f.busy = true; f.msg = ''; render();
    let res = null, err = null;
    try { const r = await sb.rpc('submit_feedback', { p_kind: k, p_category: f.cat, p_message: txt, p_device: did, p_lang: lang() }); res = r.data; err = r.error; } catch (x) { err = x; }
    f.busy = false;
    if (err || !res) { f.msg = t('errSend'); return render(); }
    if (res === 'capped') { f.msg = t('errCap'); return render(); }
    if (res === 'need_text') { f.msg = t('needDesc'); return render(); }
    if (res !== 'ok') { f.msg = t('errSend'); return render(); }
    f.ok = true; f.text = ''; f.cat = ''; render();
  }
});
const loadAll = () => Promise.all([loadTotals(), loadMine()]);
function render() {
  applyTheme();
  const r = parseRoute();
  const active = document.activeElement && document.activeElement.name;
  let body, nav;
  if (r.name === 'credits') { body = creditsPage(); nav = 'account'; }
  else if (r.name === 'sections') { body = sectionsPage(); nav = 'sections'; }
  else if (r.name === 'section') { body = sectionPage(r.id); nav = 'sections'; }
  else if (r.name === 'cmp') { body = cmpPage(r.id); nav = 'sections'; }
  else if (r.name === 'me') { body = mePage(); nav = 'me'; }
  else if (r.name === 'account') { body = accountPage(); nav = 'account'; }
  else if (r.name === 'support') { body = supportPage(); nav = 'support'; }
  else if (r.name === 'sform') { body = formPage(r.kind); nav = 'support'; }
  else if (r.name === 'faq') { body = faqPage(); nav = 'support'; }
  else { body = homePage(); nav = 'home'; }
  root.innerHTML = body + botbar(nav) + (r.name === 'credits' ? '' : welcomeBox());
  if (active) { const el = root.querySelector(`[name="${active}"]`); if (el) el.focus(); }
  else if (st.welcome) { const wb = root.querySelector('[data-act="welcome-ok"]'); if (wb) wb.focus(); }
}

const errText = e => { const m = (e && e.message || '').toLowerCase(); if (m.includes('invalid login')) return t('errBad'); if (m.includes('already')) return t('errExists'); if (m.includes('at least') || m.includes('weak') || m.includes('short')) return t('errShort'); return t('errNet'); };
async function doAuth(kind) {
  const f = root.querySelector('.auth-form'); if (!f) return;
  st.email = f.email.value.trim(); const pass = f.password.value;
  if (!st.email || !pass) { st.authMsg = t('errBad'); return render(); }
  if (pass.length < 6) { st.authMsg = t('errShort'); return render(); }
  st.busy = true; st.authMsg = ''; render();
  const { data, error } = kind === 'signup' ? await sb.auth.signUp({ email: st.email, password: pass }) : await sb.auth.signInWithPassword({ email: st.email, password: pass });
  st.busy = false;
  if (error) { st.authMsg = errText(error); return render(); }
  if (kind === 'signup' && data && data.user && !data.session) { // account exists already (no session returned)
    const r2 = await sb.auth.signInWithPassword({ email: st.email, password: pass });
    if (r2.error) { st.authMsg = t('errExists'); return render(); }
  }
  st.pass = ''; st.email = '';
}
root.addEventListener('click', async e => {
  if (e.target && e.target.id === 'welcome') return closeWelcome();
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.act === 'welcome-ok') return closeWelcome();
  if (b.dataset.act === 'google') { const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname, queryParams: { prompt: 'select_account' } } }); if (error) { st.authMsg = errText(error); render(); } return; }
  if (b.dataset.act === 'login' || b.dataset.act === 'signup') return doAuth(b.dataset.act);
  if (b.dataset.act === 'logout') { await sb.auth.signOut(); return; }
  if (b.dataset.act === 'lang') { st.langOpen = !st.langOpen; return render(); }
  if (b.dataset.lang) { st.pref = b.dataset.lang; localStorage.setItem('lang.v1', st.pref); st.langOpen = false; return render(); }
  if (b.dataset.theme) { st.theme = b.dataset.theme; localStorage.setItem('theme.v1', st.theme); return render(); }
  if (b.dataset.pick) {
    const [cid, k] = b.dataset.pick.split('|');
    if (st.mine[cid]) return; st.pending[cid] = k; delete st.saveMsg[cid]; return render();
  }
  if (b.dataset.confirm) {
    const cid = b.dataset.confirm, choice = st.pending[cid]; if (!choice) return;
    st.busy = true; render();
    if (!st.session) {
      const { data: res, error } = await sb.rpc('guest_vote', { p_cid: cid, p_choice: choice, p_device: did });
      st.busy = false;
      if (error || res === 'bad') { st.saveMsg[cid] = t('errSave'); return render(); }
      if (res === 'capped') { st.saveMsg[cid] = t('errCap'); return render(); }
      if (res === 'dup') { delete st.pending[cid]; await loadMine(); return render(); }
      st.mine[cid] = choice; delete st.pending[cid]; await loadResult(cid); await loadTotals(); return render();
    }
    const { error } = await sb.from('votes').insert({ comparison_id: cid, choice, device_id: did });
    st.busy = false;
    if (error && error.code === '23505') { delete st.pending[cid]; await loadMine(); return render(); }
    if (error) { st.saveMsg[cid] = t('errSave'); return render(); }
    st.mine[cid] = choice; delete st.pending[cid]; await loadResult(cid); await loadTotals(); render();
  }
});
root.addEventListener('keydown', e => { if (e.key === 'Escape' && st.welcome) { e.preventDefault(); return closeWelcome(); } if (e.key === 'Enter' && e.target.closest('.auth-form')) { e.preventDefault(); doAuth('login'); } });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => st.theme === 'system' && render());
window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#/support/')) { ['idea', 'problem'].forEach(k => { st.sup[k].ok = false; }); } render(); window.scrollTo(0, 0); });
sb.auth.onAuthStateChange((ev, session) => {
  const was = st.session && st.session.user.id; st.session = session;
  if (ev === 'INITIAL_SESSION' || ev === 'SIGNED_IN' || ev === 'SIGNED_OUT') setTimeout(async () => { if ((session && session.user.id) !== was || ev === 'INITIAL_SESSION') { st.pending = {}; st.authMsg = ''; await loadMine(); } render(); }, 0);
});
loadSections().then(loadComparisons).then(loadImageCredits).then(loadTotals).then(render).catch(() => render());
render();

// live results: poll counts only (no personal data) while the tab is visible
setInterval(async () => {
  if (document.hidden || !st.session || st.busy) return;
  const ids = Object.keys(st.mine); if (!ids.length) return;
  const before = JSON.stringify(st.results);
  await Promise.all(ids.map(loadResult));
  if (JSON.stringify(st.results) !== before && !(document.activeElement && /INPUT/.test(document.activeElement.tagName))) render();
}, 5000);
