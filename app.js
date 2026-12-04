import { SUPABASE_URL, SUPABASE_KEY } from './config.js';
import { LANGS, FLAG, NATIVE, RTL, S, detect, fmt, NAMES } from './i18n.js';
import './extra.js';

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
const DEFAULT_SECS = [{ id: 'football', name: 'عالم الكورة', pos: 10 }, { id: 'games', name: 'الألعاب', pos: 20 }, { id: 'food', name: 'الأكل', pos: 30 }];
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
function compare(c) {
  const locked = st.mine[c.id];
  const cur = locked || st.pending[c.id];
  const dis = k => (locked && locked !== k) ? ' disabled' : '';
  const label = cur ? { a: nm(c.a), b: nm(c.b), both: t('both'), none: t('neither') }[cur] : '';
  const btn = (k, cls, txt) => `<button type="button" class="${cls}${cur === k ? ' is-on' : ''}" data-pick="${c.id}|${k}" aria-pressed="${cur === k}"${dis(k)}>${esc(txt)}</button>`;
  let res = '';
  if (locked) {
    const r = st.results[c.id] || { a: 0, b: 0, both: 0, none: 0 };
    const tot = r.a + r.b + r.both + r.none || 1;
    const rows = [['a', nm(c.a)], ['b', nm(c.b)], ['both', t('both')], ['none', t('neither')]];
    res = `<div class="cmp-res">${rows.map(([k, name]) => { const p = Math.round(r[k] * 100 / tot); return `<div class="cmp-bar"><span>${esc(name)}</span><span class="cmp-track"><span class="cmp-fill cmp-fill-${k}" style="width:${p}%"></span></span><b dir="ltr">${r[k]} · ${p}%</b></div>`; }).join('')}<p class="cmp-note">${esc(t('votesTotal', { n: r.a + r.b + r.both + r.none }))}</p></div>`;
  }
  return `<section class="cmp" aria-label="${esc(nm(c.a))} / ${esc(nm(c.b))}">
    <div class="cmp-row">${side(c.a, 'red', cur === 'a')}<span class="cmp-vs" dir="ltr">VS</span>${side(c.b, 'blue', cur === 'b')}</div>
    <div class="cmp-row cmp-btns">${btn('a', 'cmp-pick cmp-red', t('pick', { name: nm(c.a) }))}<span aria-hidden="true"></span>${btn('b', 'cmp-pick cmp-blue', t('pick', { name: nm(c.b) }))}</div>
    <div class="cmp-extra">${btn('both', 'cmp-pill', t('both'))}${btn('none', 'cmp-pill', t('neither'))}</div>
    ${(!locked && st.pending[c.id]) ? `<div class="cmp-confirm"><button type="button" class="btn" data-confirm="${c.id}"${st.busy ? ' disabled' : ''}>${t('confirm')}</button></div>` : ''}
    ${st.saveMsg[c.id] ? `<p class="msg" role="alert">${esc(st.saveMsg[c.id])}</p>` : ''}
    ${locked ? `<p class="cmp-done" role="status">${esc(st.session ? t('locked', { label }) : t('lockedDevice', { label }))}</p>${res}` : ''}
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
  return w ? `<p class="cred-line">${t('marks')} ${w.join(' · ')}</p>` : '';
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
  return `<p><a href="#/">&larr; ${t('title')}</a></p><h1>حقوق الصور / Photo credits</h1>${credits()}${imageCredits()}<p class="cred-line">${t('marks')} ${allMarks.join(' · ')}</p>`;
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
function render() {
  applyTheme();
  if (location.hash === '#/credits') { root.innerHTML = creditsPage(); return; }
  const r = route();
  const cur = lang();
  const active = document.activeElement && document.activeElement.name;
  root.innerHTML = `<h1>${t('title')}</h1><p class="intro">${t('intro')}</p>
  <div class="cmp-bar-top">
    <nav class="cmp-nav" aria-label="${t('sections')}">${tabs.map(x => `<a href="#${x.to}"${x.to === r.to ? ' aria-current="page"' : ''}>${esc(secLabel(x.key))}</a>`).join('')}</nav>
    <div class="cmp-tools">
      <button type="button" class="cmp-lang-btn" data-act="lang" aria-expanded="${st.langOpen}"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.8 2.6 4.2 5.8 4.2 9.5s-1.4 6.9-4.2 9.5c-2.8-2.6-4.2-5.8-4.2-9.5S9.2 5.1 12 2.5z"/></svg><span>${t('language')}</span><span class="cmp-flag" aria-hidden="true">${FLAG[cur]}</span></button>
      <div class="cmp-theme" role="group" aria-label="${t('themeAria')}">${['system', 'light', 'dark'].map(k => `<button type="button" data-theme="${k}" aria-pressed="${st.theme === k}" class="${st.theme === k ? 'is-on' : ''}">${t(k)}</button>`).join('')}</div>
    </div>
  </div>
  ${st.langOpen ? `<div class="cmp-langs" role="group" aria-label="${t('language')}">${LANGS.map(k => `<button type="button" data-lang="${k}" lang="${k}" dir="${RTL.includes(k) ? 'rtl' : 'ltr'}" aria-pressed="${cur === k}" class="${cur === k ? 'is-on' : ''}"><span class="cmp-flag" aria-hidden="true">${FLAG[k]}</span><span>${NATIVE[k]}</span></button>`).join('')}</div>` : ''}
  ${authBox()}
  <h2>${esc(secLabel(r.key))}</h2><div class="cmp-list">${(sections[r.key] || []).map(compare).join('')}</div>
  <footer class="cred"><p class="cred-line"><a href="#/credits">حقوق الصور / Photo credits</a></p></footer>${welcomeBox()}`;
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
      st.mine[cid] = choice; delete st.pending[cid]; await loadResult(cid); return render();
    }
    const { error } = await sb.from('votes').insert({ comparison_id: cid, choice, device_id: did });
    st.busy = false;
    if (error && error.code === '23505') { delete st.pending[cid]; await loadMine(); return render(); }
    if (error) { st.saveMsg[cid] = t('errSave'); return render(); }
    st.mine[cid] = choice; delete st.pending[cid]; await loadResult(cid); render();
  }
});
root.addEventListener('keydown', e => { if (e.key === 'Escape' && st.welcome) { e.preventDefault(); return closeWelcome(); } if (e.key === 'Enter' && e.target.closest('.auth-form')) { e.preventDefault(); doAuth('login'); } });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => st.theme === 'system' && render());
window.addEventListener('hashchange', render);
sb.auth.onAuthStateChange((ev, session) => {
  const was = st.session && st.session.user.id; st.session = session;
  if (ev === 'INITIAL_SESSION' || ev === 'SIGNED_IN' || ev === 'SIGNED_OUT') setTimeout(async () => { if ((session && session.user.id) !== was || ev === 'INITIAL_SESSION') { st.pending = {}; st.authMsg = ''; await loadMine(); } render(); }, 0);
});
loadSections().then(loadComparisons).then(loadImageCredits).then(render).catch(() => render());
render();

// live results: poll counts only (no personal data) while the tab is visible
setInterval(async () => {
  if (document.hidden || !st.session || st.busy) return;
  const ids = Object.keys(st.mine); if (!ids.length) return;
  const before = JSON.stringify(st.results);
  await Promise.all(ids.map(loadResult));
  if (JSON.stringify(st.results) !== before && !(document.activeElement && /INPUT/.test(document.activeElement.tagName))) render();
}, 5000);
