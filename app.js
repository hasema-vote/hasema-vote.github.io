import { SUPABASE_URL, SUPABASE_KEY } from './config.js';
import { LANGS, FLAG, NATIVE, RTL, S, detect, fmt, NAMES } from './i18n.js';
import { GAMES } from './games.js';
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

const img = f => /\.svg$/i.test(f) ? `/img/${f}` : `/img/${f.replace(/\.(jpe?g|png)$/i, '.webp')}`;
const IMGD = {"ahly":[241,400],"amr":[260,248],"android":[260,248],"barca":[260,263],"basbousa":[260,248],"burger":[260,260],"chocolate":[260,260],"coffee":[260,279],"concert":[260,325],"dbz":[260,248],"efootball":[260,260],"ff":[260,37],"fifa":[260,260],"gta5":[260,224],"gta6":[260,144],"hamo":[260,149],"iphone":[260,124],"kabonga":[260,260],"ketchup":[260,193],"kunafa":[260,260],"laptop":[260,260],"living":[260,347],"mayo":[260,248],"messi":[260,389],"naruto":[260,248],"pc":[260,260],"pizza":[260,260],"ps":[260,143],"pubg":[260,194],"rap":[260,462],"real":[260,350],"ronaldo2":[260,325],"street":[260,462],"summer":[260,260],"tamer":[260,248],"tea":[260,248],"vanilla":[260,260],"winter":[260,352],"xbox":[260,205],"zamalek":[260,360]};
const imgd = f => IMGD[String(f).split('/').pop().replace(/\.[a-z0-9]+$/i, '')] || null;
const football = [
  { id: 'messi-ronaldo', a: { key: 'messi', img: img('messi.jpg'), sub: 'argentina' }, b: { key: 'ronaldo', img: img('ronaldo2.jpg'), sub: 'portugal' } },
  { id: 'real-barca', a: { key: 'real', img: img('real.png'), logo: true, sub: 'spain' }, b: { key: 'barca', img: img('barca.png'), logo: true, sub: 'spain' } },
  { id: 'ahly-zamalek', a: { key: 'ahly', img: img('ahly.png'), logo: true, sub: 'egypt' }, b: { key: 'zamalek', img: img('zamalek.png'), logo: true, sub: 'egypt' } },
];
const games = [{ id: 'pubg-ff', a: { key: 'pubg', img: img('pubg.png'), logo: true, wide: true }, b: { key: 'ff', img: img('ff.png'), logo: true, wide: true } }];
const food = [{ id: 'vanilla-choc', a: { key: 'vanilla', img: img('vanilla.png') }, b: { key: 'chocolate', img: img('chocolate.png') } }];
const DEFAULT_SECS = [{ id: 'football', name: 'عالم الكورة', pos: 10 }, { id: 'games', name: 'الألعاب', pos: 20 }, { id: 'food', name: 'الأكلات والمشروبات', pos: 30 }];
const NEWGAMES = [
  { id: 'gta5-6', a: { key: 'gta5', img: img('gta5.jpg'), big: true, fit: 'contain' }, b: { key: 'gta6', img: img('gta6.jpg'), big: true, fit: 'contain' } },
  { id: 'fifa-pes', a: { key: 'fifa', img: img('fifa.jpg'), big: true, fit: 'contain' }, b: { key: 'pes', img: img('efootball.jpg'), big: true, fit: 'contain' } },
];
const NEWFOOD = [
  { id: 'burger-pizza', a: { key: 'burger', img: img('burger.jpg'), big: true }, b: { key: 'pizza', img: img('pizza.jpg'), big: true } },
  { id: 'ketchup-mayo', a: { key: 'ketchup', img: img('ketchup.jpg'), big: true }, b: { key: 'mayo', img: img('mayo.jpg'), big: true } },
  { id: 'kunafa-basbousa', a: { key: 'kunafa', img: img('kunafa.jpg'), big: true }, b: { key: 'basbousa', img: img('basbousa.jpg'), big: true } },
  { id: 'coffee-tea', a: { key: 'coffee', img: img('coffee.jpg'), big: true, fit: 'contain' }, b: { key: 'tea', img: img('tea.jpg'), big: true } },
];
const NEWSECS = {
  devices: [
  { id: 'ps-xbox', a: { key: 'ps', img: img('ps.jpg'), big: true, fit: 'contain' }, b: { key: 'xbox', img: img('xbox.jpg'), big: true, fit: 'contain' } },
  { id: 'pc-laptop', a: { key: 'pc', img: img('pc.jpg'), big: true, fit: 'contain' }, b: { key: 'laptop', img: img('laptop.jpg'), big: true, fit: 'contain' } },
  { id: 'iphone-android', a: { key: 'iphone', img: img('iphone.jpg'), big: true, fit: 'contain' }, b: { key: 'android', img: img('android.jpg'), big: true } },
  ],
  anime: [
  { id: 'dbz-naruto', a: { key: 'dbz', img: img('dbz.jpg'), big: true }, b: { key: 'naruto', img: img('naruto.jpg'), big: true } },
  ],
  music: [
  { id: 'amr-tamer', a: { key: 'amr', img: img('amr.jpg'), big: true, pos: '50% 50%' }, b: { key: 'tamer', img: img('tamer.jpg'), big: true, pos: '50% 50%' } },
  { id: 'kabonga-morshedy', a: { key: 'kabonga', img: img('kabonga.jpg'), big: true, pos: '50% 50%' }, b: { key: 'morshedy', img: img('hamo.jpg'), big: true, pos: '50% 50%' } },
  { id: 'rap-mahragan', a: { key: 'rap', img: img('rap.jpg'), big: true, fit: 'contain' }, b: { key: 'mahragan', img: img('concert.jpg'), big: true } },
  ],
  school: [
  { id: 'ilmi-adabi', a: { key: 'ilmi', img: img('flask.svg'), logo: true }, b: { key: 'adabi', img: img('book.svg'), logo: true } },
  { id: 'amm-bac', a: { key: 'amm', img: img('school.svg'), logo: true }, b: { key: 'bac', img: img('cap.svg'), logo: true } },
  { id: 'sena-tegari', a: { key: 'sena', img: img('gear.svg'), logo: true }, b: { key: 'tegari', img: img('bag.svg'), logo: true } },
  ],
  misc: [
  { id: 'summer-winter', a: { key: 'summer', img: img('summer.jpg'), big: true }, b: { key: 'winter', img: img('winter.jpg'), big: true } },
  { id: 'home-out', a: { key: 'home', img: img('living.jpg'), big: true }, b: { key: 'out', img: img('street.jpg'), big: true } },
  ]
};
const NEWSEC_LIST = [{ id: 'devices', name: 'الأجهزة', pos: 40 }, { id: 'anime', name: 'أنمي', pos: 50 }, { id: 'music', name: 'موسيقى', pos: 60 }, { id: 'school', name: 'مدرسة وحياة', pos: 70 }, { id: 'misc', name: 'عشوائيات', pos: 80 }];
const builtins = {}; [...football, ...games, ...food].forEach(c => { builtins[c.id] = c; });
let secs = DEFAULT_SECS.concat(NEWSEC_LIST);
let tabs = [];
let sections = { football: [], games: [], food: [], devices: [], anime: [], music: [], school: [], misc: [] };
const secLabel = id => (S[id] ? t(id) : ((secs.find(x => x.id === id) || {}).name || id));
function buildTabs() { tabs = secs.map((s, i) => ({ to: i === 0 ? '/' : '/' + s.id, key: s.id })); }
async function loadSections() {
  const { data, error } = await sb.from('sections').select('id,name,pos,published').eq('published', true).order('pos');
  if (!error && data && data.length) secs = data.map(r => ({ id: r.id, name: r.name, pos: Number(r.pos) || 0 }));
  NEWSEC_LIST.forEach(ns => { if (!secs.some(s => s.id === ns.id)) secs.push(ns); });
  secs.sort((a, b) => (Number(a.pos) || 0) - (Number(b.pos) || 0));
  sections = {}; secs.forEach(s => { sections[s.id] = []; });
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
  const local = Object.assign({ games: NEWGAMES, food: NEWFOOD }, NEWSECS);
  Object.keys(local).forEach(sec => {
    const cur = sections[sec] || (sections[sec] = []);
    local[sec].forEach(c => { const i = cur.findIndex(x => x.id === c.id); if (i >= 0) cur[i] = c; else cur.push(c); });
  });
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

document.documentElement.classList.add('app-shell');
const st = {
  session: null, mine: {}, pending: {}, results: {}, busy: false, authMsg: '', saveMsg: {},
  theme: localStorage.getItem('theme.v1') || 'system',
  pref: localStorage.getItem('lang.v1') || 'auto',
  langOpen: false, email: '', pass: '',
  welcome: (() => { try { if (/bot\b|crawler|spider|slurp|facebookexternalhit|googlebot|bingbot|yandex|baiduspider|duckduckbot|applebot|petalbot|headlesschrome|google-inspectiontool/i.test(navigator.userAgent || '')) return false; return localStorage.getItem('welcome.v1') !== '1'; } catch (e) { return true; } })(),
  share: null,
};
const closeWelcome = () => { st.welcome = false; try { localStorage.setItem('welcome.v1', '1'); } catch (e) {} render(); };
const lang = () => (st.pref !== 'auto' && LANGS.includes(st.pref)) ? st.pref : detect();
const t = (k, v = {}) => fmt(S[k][lang()], v);
const n = k => NAMES[k][lang()];
const nm = s => (s.text != null ? s.text : n(s.key));
const CMP_PATH = (() => { const m = location.pathname.match(/^\/c\/([^/]+)\/?$/); return m ? decodeURIComponent(m[1]) : null; })();
const ADMIN_UID = '9e813017-1513-4210-b1a1-53351df1c02c';
const VID = (() => { try { return crypto.randomUUID(); } catch (e) { return 'v' + Math.random().toString(36).slice(2) + Date.now().toString(36); } })();
let lastView = '';
function logView(vp) {
  try {
    if (st.session && st.session.user && st.session.user.id === ADMIN_UID) return;
    let ref = '';
    try { if (document.referrer && document.referrer.indexOf(location.origin) !== 0) ref = new URL(document.referrer).hostname.slice(0, 120); } catch (e) {}
    const pr = sb.rpc('track_view', { p_path: vp.slice(0, 200), p_ref: ref, p_vid: VID });
    if (pr && pr.then) Promise.resolve(pr).then(function () {}, function () {});
  } catch (e) {}
}
const route = () => { const h = location.hash.replace(/^#/, '') || '/'; return tabs.find(x => x.to === h) || tabs[0] || { to: '/', key: 'football' }; };
function parseRoute() {
  if (CMP_PATH) return { name: 'cmp', id: CMP_PATH };
  const h = location.hash.replace(/^#/, '') || '/';
  if (h === '/credits') return { name: 'credits' };
  if (h === '/sections') return { name: 'sections' };
  if (h === '/me') return { name: 'me' };
  if (h === '/account') return { name: 'account' };
  if (h === '/support') return { name: 'support' };
  if (h === '/games') return { name: 'games' };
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
  if (!CMP_PATH) document.title = 'المقارنة الحاسمة - The Decisive Comparison';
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

const emblem = s => { const d = s.img ? imgd(s.img) : null; return `<span class="cmp-emblem${s.logo ? ' is-logo' : ''}${s.wide ? ' is-wide' : ''}${s.big ? ' is-big' : ''}${s.fit === 'contain' ? ' is-contain' : ''}">${s.img ? `<img src="${s.img}" alt="${esc(nm(s))}"${d ? ` width="${d[0]}" height="${d[1]}"` : ''} loading="lazy" decoding="async"${s.pos ? ` style="object-position:${s.pos}"` : ''}>` : ''}</span>`; };
const sideOf = (c, s, tone, on) => `<a class="cmp-side cmp-${tone}${on ? ' is-on' : ''}" href="/c/${encodeURIComponent(c.id)}/"><span class="cmp-emblem-wrap">${emblem(s)}${on ? `<span class="cmp-tick" aria-hidden="true">✓</span>` : ''}</span><span class="cmp-name">${esc(nm(s))}</span>${s.sub ? `<span class="cmp-sub">${esc(n(s.sub))}</span>` : ''}</a>`;
function splitBar(r) {
  const ab = r.a + r.b;
  const pa = ab ? Math.round(r.a * 100 / ab) : 0, pb = ab ? 100 - pa : 0;
  return `<div class="cmp-split"><b>${pa}%</b><span class="cmp-split-bar" aria-hidden="true"><i class="cmp-fill-a" style="width:${pa}%"></i><i class="cmp-fill-b" style="width:${pb}%"></i></span><b>${pb}%</b></div>`;
}
function resultsBlock(c) {
  const r = st.results[c.id] || { a: 0, b: 0, both: 0, none: 0 };
  const tot = r.a + r.b + r.both + r.none || 1;
  const pbo = Math.round(r.both * 100 / tot), pno = Math.round(r.none * 100 / tot);
  return `<div class="cmp-res">${splitBar(r)}<p class="cmp-note">${esc(t('both'))} ${pbo}% · ${esc(t('neither'))} ${pno}%</p><p class="cmp-note">${esc(t('votesTotal', { n: r.a + r.b + r.both + r.none }))}</p></div>`;
}
function card(c, sec) {
  const locked = st.mine[c.id];
  const cur = locked || st.pending[c.id];
  const dis = k => (locked && locked !== k) ? ' disabled' : '';
  const pick = (k, tone, s) => `<button type="button" class="cmp-pick cmp-${tone}${cur === k ? ' is-on' : ''}" data-pick="${c.id}|${k}" aria-pressed="${cur === k}"${dis(k)}>${esc(t('pick', { name: nm(s) }))}</button>`;
  const pill = (k, txt) => `<button type="button" class="cmp-pill${cur === k ? ' is-on' : ''}" data-pick="${c.id}|${k}" aria-pressed="${cur === k}"${dis(k)}>${esc(txt)}</button>`;
  return `<section class="cmp${locked ? ' is-voted' : ''}" data-sec="${esc(sec)}" data-cmp="${esc(c.id)}" aria-label="${esc(nm(c.a))} / ${esc(nm(c.b))}">
    <div class="cmp-row">${sideOf(c, c.a, 'red', cur === 'a')}<span class="cmp-vs">VS</span>${sideOf(c, c.b, 'blue', cur === 'b')}</div>
    <div class="cmp-row cmp-btns">${pick('a', 'red', c.a)}<span></span>${pick('b', 'blue', c.b)}</div>
    <div class="cmp-extra">${pill('both', t('both'))}${pill('none', t('neither'))}</div>
    ${(!locked && st.pending[c.id]) ? `<div class="cmp-confirm"><button type="button" class="btn" data-confirm="${c.id}"${st.busy ? ' disabled' : ''}>${t('confirm')}</button></div>` : ''}
    ${st.saveMsg[c.id] ? `<p class="msg" role="alert">${esc(st.saveMsg[c.id])}</p>` : ''}
    ${locked ? resultsBlock(c) : ''}
  </section>`;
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
const totalVotes = () => Object.keys(totals).reduce((n, k) => n + (Number(totals[k]) || 0), 0);
const byVotes = list => list.slice().sort((x, y) => ((Number(totals[y.id]) || 0) - (Number(totals[x.id]) || 0)) || ((Number(x.pos) || 0) - (Number(y.pos) || 0)));
const siteUrl = () => location.origin + location.pathname;
const cmpUrl = id => location.origin + '/c/' + encodeURIComponent(id) + '/';
const SHARE_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.6l6.8 3.9M15.4 6.5l-6.8 3.9"/></svg>';
const shareBtn = (kind, id) => `<button type="button" class="share-btn" data-share="${kind}${id ? '|' + esc(id) : ''}">${SHARE_ICON}<span>${esc(t('shareLabel'))}</span></button>`;

const IMG_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.6" cy="9.6" r="1.5"/><path d="M4 17.2l4.8-3.9 3.4 2.9 2.9-2.4L20 17"/></svg>';
const imgStrings = () => (lang() === 'ar'
  ? { btn: 'شارك صورة النتيجة', saved: 'الصورة اتحفظت في جهازك، ابعتها في واتساب.', failed: 'مش عارف أعمل الصورة دلوقتي.', shareTitle: 'نتيجة المقارنة', siteName: 'المقارنة الحاسمة', total: 'إجمالي الأصوات', both: 'الاتنين', none: 'ولا واحد', site: 'hasema-vote.github.io' }
  : { btn: 'Share the result as an image', saved: 'Image saved to your device. Send it on WhatsApp.', failed: 'Could not build the image right now.', shareTitle: 'Comparison result', siteName: 'The Decisive Comparison', total: 'Total votes', both: 'Both', none: 'Neither', site: 'hasema-vote.github.io' });
const imgShareBtn = id => `<button type="button" class="share-btn share-btn-img" data-shareimg="${esc(id)}">${IMG_ICON}<span>${esc(imgStrings().btn)}</span></button>`;

function drawResultCard(c, r, cardEl) {
  const W = 1080, H = 1350;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  const S = imgStrings();
  const F = (w, s) => `${w} ${s}px -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans Arabic", "Cairo", Tahoma, Arial, sans-serif`;
  const bg = x.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#0d0f14'); bg.addColorStop(1, '#181d2a');
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  x.fillStyle = '#d62839'; x.fillRect(0, 0, W / 2, 12);
  x.fillStyle = '#1f5fd1'; x.fillRect(W / 2, 0, W / 2, 12);

  x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';

  x.fillStyle = '#8b93a7'; x.font = F(600, 34); x.fillText(S.siteName, W / 2, 100);

  let size = 66;
  const title = cmpTitle(c);
  const maxTitle = W - 150;
  while (size > 34) { x.font = F(800, size); if (x.measureText(title).width <= maxTitle) break; size -= 2; }
  x.fillStyle = '#f4f6fa'; x.font = F(800, size);
  x.fillText(title, W / 2, 200);

  const ab = r.a + r.b;
  const pa = ab ? Math.round(r.a * 100 / ab) : 0, pb = ab ? 100 - pa : 0;
  const tot = r.a + r.b + r.both + r.none;

  const cy = 470, rad = 128;
  const cols = [{ s: c.a, pct: pa, cx: W / 2 + 250, color: '#d62839' }, { s: c.b, pct: pb, cx: W / 2 - 250, color: '#1f5fd1' }];
  const imgs = cardEl ? [...cardEl.querySelectorAll('.cmp-side .cmp-emblem img')] : [];
  cols.forEach((col, i) => {
    const img = imgs[i];
    if (img && img.complete && img.naturalWidth) {
      x.save();
      x.beginPath(); x.arc(col.cx, cy, rad, 0, Math.PI * 2); x.closePath(); x.clip();
      const k = Math.max(2 * rad / img.naturalWidth, 2 * rad / img.naturalHeight);
      const iw = img.naturalWidth * k, ih = img.naturalHeight * k;
      x.drawImage(img, col.cx - iw / 2, cy - ih / 2, iw, ih);
      x.restore();
    } else {
      x.beginPath(); x.arc(col.cx, cy, rad, 0, Math.PI * 2);
      x.fillStyle = '#1c2130'; x.fill();
    }
    x.beginPath(); x.arc(col.cx, cy, rad, 0, Math.PI * 2);
    x.lineWidth = 7; x.strokeStyle = col.color; x.stroke();

    const nmText = nm(col.s);
    let ns = 46;
    while (ns > 26) { x.font = F(700, ns); if (x.measureText(nmText).width <= 420) break; ns -= 2; }
    x.fillStyle = '#eef1f7'; x.font = F(700, ns);
    x.fillText(nmText, col.cx, cy + rad + 66);

    x.fillStyle = col.color; x.font = F(900, 96);
    x.direction = 'ltr'; x.fillText(col.pct + '%', col.cx, cy + rad + 176); x.direction = 'rtl';
  });

  const barX = 140, barY = 830, barW = W - 280, barH = 30, r2 = 15;
  x.save();
  x.beginPath();
  if (x.roundRect) { x.roundRect(barX, barY, barW, barH, r2); } else { x.rect(barX, barY, barW, barH); }
  x.clip();
  x.fillStyle = '#252b3a'; x.fillRect(barX, barY, barW, barH);
  const wA = Math.round(barW * pa / 100);
  x.fillStyle = '#d62839'; x.fillRect(barX + barW - wA, barY, wA, barH);
  x.fillStyle = '#1f5fd1'; x.fillRect(barX, barY, barW - wA, barH);
  x.restore();

  const pbo = tot ? Math.round(r.both * 100 / tot) : 0, pno = tot ? Math.round(r.none * 100 / tot) : 0;
  const iso = v => '\u2066' + v + '\u2069';
  x.fillStyle = '#9aa3b7'; x.font = F(600, 34);
  x.fillText(`${S.both} ${iso(pbo + '%')}  ·  ${S.none} ${iso(pno + '%')}`, W / 2, 930);

  x.fillStyle = '#f4f6fa'; x.font = F(800, 46);
  x.fillText(`${S.total} ${iso(String(tot))}`, W / 2, 1020);

  const bw = 640, bh = 84, bx = (W - bw) / 2, by = 1192;
  x.beginPath();
  if (x.roundRect) { x.roundRect(bx, by, bw, bh, 42); } else { x.rect(bx, by, bw, bh); }
  x.fillStyle = '#20263a'; x.fill();
  x.strokeStyle = '#3a4358';
  x.lineWidth = 2; x.stroke();
  x.fillStyle = '#cfd6e6'; x.font = F(700, 38);
  x.fillText(S.site, W / 2, by + 56);

  return cv;
}

function blobFromCanvas(cv) {
  const url = cv.toDataURL('image/png');
  const bin = atob(url.split(',')[1]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: 'image/png' });
}

async function shareResultImage(cid) {
  const S = imgStrings();
  const f = findCmp(cid);
  if (!f) return;
  const r = st.results[cid] || { a: 0, b: 0, both: 0, none: 0 };
  const cardEl = document.querySelector('.cmp[data-cmp="' + cid.replace(/"/g, '') + '"]');
  let blob;
  try { blob = blobFromCanvas(drawResultCard(f.c, r, cardEl)); }
  catch (e) { st.imgMsg = { id: cid, text: S.failed }; render(); return; }
  const name = 'hasema-' + cid + '.png';
  const file = new File([blob], name, { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: S.shareTitle }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; a.rel = 'noopener';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  st.imgMsg = { id: cid, text: S.saved };
  render();
}

const sharePayload = (kind, id) => {
  if (kind === 'cmp') {
    const f = findCmp(id);
    if (f) return { url: cmpUrl(id), text: t('shareAsk', { a: nm(f.c.a), b: nm(f.c.b) }) };
  }
  return { url: siteUrl(), text: t('shareSiteText') };
};
async function doShare(kind, id) {
  const p = sharePayload(kind, id);
  const msg = p.text + '\n' + p.url;
  if (navigator.share) {
    try { await navigator.share({ title: t('title'), text: p.text, url: p.url }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  st.share = { msg };
  render();
  try { await navigator.clipboard.writeText(msg); } catch (e) {}
}
function shareFallbackBox() {
  if (!st.share) return '';
  const wa = 'https://wa.me/?text=' + encodeURIComponent(st.share.msg);
  return `<div class="welcome-wrap share-wrap" id="sharefb" role="dialog" aria-modal="true" aria-labelledby="sharefb-t"><div class="welcome share-fb"><h2 id="sharefb-t">${esc(t('shareTitle'))}</h2><p class="share-fb-link" dir="auto">${esc(st.share.msg)}</p><a class="btn share-wa" href="${esc(wa)}" target="_blank" rel="noopener">${esc(t('shareWhatsApp'))}</a><button type="button" class="btn ghost" data-act="share-close">${esc(t('shareClose'))}</button></div></div>`;
}
function compare(c, sec) {
  const locked = st.mine[c.id];
  const cur = locked || st.pending[c.id];
  const dis = k => (locked && locked !== k) ? ' disabled' : '';
  const label = cur ? { a: nm(c.a), b: nm(c.b), both: t('both'), none: t('neither') }[cur] : '';
  const btn = (k, cls, txt) => `<button type="button" class="${cls}${cur === k ? ' is-on' : ''}" data-pick="${c.id}|${k}" aria-pressed="${cur === k}"${dis(k)}>${esc(txt)}</button>`;
  const side = (s, tone, on) => `<div class="cmp-side cmp-${tone}${on ? ' is-on' : ''}"><span class="cmp-emblem-wrap">${emblem(s)}${on ? `<span class="cmp-tick" aria-hidden="true">✓</span>` : ''}</span><span class="cmp-name">${esc(nm(s))}</span>${s.sub ? `<span class="cmp-sub">${esc(n(s.sub))}</span>` : ''}</div>`;
  return `<section class="cmp${locked ? ' is-voted' : ''}" data-sec="${esc(sec)}" data-cmp="${esc(c.id)}" aria-label="${esc(nm(c.a))} / ${esc(nm(c.b))}">
    <div class="cmp-row">${side(c.a, 'red', cur === 'a')}<span class="cmp-vs big">VS</span>${side(c.b, 'blue', cur === 'b')}</div>
    <div class="cmp-row cmp-btns">${btn('a', 'cmp-pick cmp-red', t('pick', { name: nm(c.a) }))}<span></span>${btn('b', 'cmp-pick cmp-blue', t('pick', { name: nm(c.b) }))}</div>
    <div class="cmp-extra">${btn('both', 'cmp-pill', t('both'))}${btn('none', 'cmp-pill', t('neither'))}</div>
    ${(!locked && st.pending[c.id]) ? `<div class="cmp-confirm"><button type="button" class="btn" data-confirm="${c.id}"${st.busy ? ' disabled' : ''}>${t('confirm')}</button></div>` : ''}
    ${st.saveMsg[c.id] ? `<p class="msg" role="alert">${esc(st.saveMsg[c.id])}</p>` : ''}
    ${locked ? `<p class="cmp-done" role="status">${esc(st.session ? t('locked', { label }) : t('lockedDevice', { label }))}</p>` : ''}
    ${locked ? resultsBlock(c) : ''}
    ${locked ? numbersCard(c) : ''}
    ${locked ? shareBtn('cmp', c.id) : ''}
    ${locked ? imgShareBtn(c.id) : ''}
    ${(locked && st.imgMsg && st.imgMsg.id === c.id) ? `<p class="msg" role="status">${esc(st.imgMsg.text)}</p>` : ''}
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
  games: '<path d="M17.3 5.5H6.7a4 4 0 0 0-3.98 3.6C2.6 9.9 2 14.7 2 16.2a2.9 2.9 0 0 0 2.9 2.9c1 0 1.5-.5 2-1l1.4-1.4a2 2 0 0 1 1.4-.6h4.6a2 2 0 0 1 1.4.6l1.4 1.4c.5.5 1 1 2 1a2.9 2.9 0 0 0 2.9-2.9c0-1.5-.6-6.3-.72-7.1A4 4 0 0 0 17.3 5.5z"/><path d="M7.5 9.2v3.4M5.8 10.9h3.4"/><circle cx="15.4" cy="10.4" r=".95"/><circle cx="17.6" cy="12.4" r=".95"/>',
};
const icon = k => `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>`;
function botbar(active) {
  const items = [['home', '/', 'navHome'], ['sections', '/sections', 'navSections'], ['me', '/me', 'navResults'], ['account', '/account', 'navAccount'], ['games', '/games', 'navGames'], ['support', '/support', 'navSupport']];
  return `<nav class="botbar" aria-label="${esc(t('mainNav'))}">${items.map(([k, to, lbl]) => `<a href="#${to}"${active === k ? ' aria-current="page" class="is-on"' : ''}>${icon(k)}<span>${esc(t(lbl))}</span></a>`).join('')}</nav>`;
}
const ART = {
  football: '<defs><linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb4f2"/><stop offset="1" stop-color="#cfeaff"/></linearGradient></defs><rect width="400" height="150" fill="url(#gsky)"/><rect y="62" width="400" height="88" fill="#2f9e4f"/><g fill="#38b25b"><rect y="62" width="400" height="14"/><rect y="90" width="400" height="16"/><rect y="122" width="400" height="28"/></g><path d="M0 62h400" stroke="#fff" stroke-width="2" opacity=".8"/><ellipse cx="200" cy="106" rx="70" ry="22" fill="none" stroke="#fff" stroke-width="2" opacity=".85"/><ellipse cx="226" cy="124" rx="26" ry="5" fill="#000" opacity=".22"/><circle cx="220" cy="100" r="26" fill="#fff" stroke="#222" stroke-width="2"/><path d="M220 86l12 9-4.6 14h-14.8l-4.6-14z" fill="#222"/><path d="M220 74v12M232 95l13-4M227.4 109l8 11M212.6 109l-8 11M208 95l-13-4" stroke="#222" stroke-width="2"/>',
  games: '<defs><linearGradient id="ggm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b2a8f"/><stop offset="1" stop-color="#8a3fd1"/></linearGradient></defs><rect width="400" height="150" fill="url(#ggm)"/><g fill="#fff" opacity=".18"><circle cx="40" cy="30" r="3"/><circle cx="350" cy="40" r="4"/><circle cx="90" cy="120" r="2.5"/><circle cx="330" cy="115" r="3"/><circle cx="300" cy="20" r="2"/></g><ellipse cx="200" cy="128" rx="88" ry="8" fill="#000" opacity=".25"/><path d="M140 52h120c28 0 46 22 52 52 3 14-4 24-16 22-10-1-16-10-24-22-6-8-12-10-22-10h-80c-10 0-16 2-22 10-8 12-14 21-24 22-12 2-19-8-16-22 6-30 24-52 52-52z" fill="#2b2d3a" stroke="#14151c" stroke-width="2"/><path d="M143 56h114" stroke="#fff" opacity=".18" stroke-width="3" stroke-linecap="round"/><path d="M150 76v18M141 85h18" stroke="#e8e8f0" stroke-width="5" stroke-linecap="round"/><circle cx="256" cy="74" r="5.5" fill="#4dd0e1"/><circle cx="270" cy="86" r="5.5" fill="#ef5350"/><circle cx="242" cy="86" r="5.5" fill="#66bb6a"/><circle cx="256" cy="98" r="5.5" fill="#ffd54f"/><circle cx="184" cy="98" r="9" fill="#1b1c25"/><circle cx="216" cy="98" r="9" fill="#1b1c25"/>',
  food: '<defs><linearGradient id="gfd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9c9"/><stop offset="1" stop-color="#ffc98f"/></linearGradient></defs><rect width="400" height="150" fill="url(#gfd)"/><ellipse cx="200" cy="138" rx="150" ry="7" fill="#7a4a1d" opacity=".2"/><g><path d="M96 60h72l-8 62a8 8 0 0 1-8 7h-40a8 8 0 0 1-8-7z" fill="#f2fbff" stroke="#8fb8cf" stroke-width="3"/><path d="M101 78h62l-6.5 44a6 6 0 0 1-6 5h-37a6 6 0 0 1-6-5z" fill="#ff9f1c"/><ellipse cx="132" cy="78" rx="31" ry="5" fill="#ffb84d"/><circle cx="118" cy="96" r="3" fill="#fff" opacity=".7"/><circle cx="141" cy="108" r="2.5" fill="#fff" opacity=".7"/><circle cx="127" cy="114" r="2" fill="#fff" opacity=".6"/><path d="M152 28l-12 50" stroke="#e63946" stroke-width="8" stroke-linecap="round"/><path d="M152 28l-12 50" stroke="#ff7b7b" stroke-width="3" stroke-linecap="round"/><circle cx="96" cy="62" r="12" fill="#ffe066" stroke="#e0b800" stroke-width="2"/><path d="M96 50v24M84 62h24M87 53l18 18M105 53l-18 18" stroke="#e0b800" stroke-width="1.4" opacity=".65"/></g><g><path d="M222 78c0-26 20-40 50-40s50 14 50 40z" fill="#d9903d" stroke="#a8631d" stroke-width="2.5"/><g fill="#fff3d6"><ellipse cx="250" cy="52" rx="3" ry="1.8"/><ellipse cx="272" cy="46" rx="3" ry="1.8"/><ellipse cx="293" cy="54" rx="3" ry="1.8"/><ellipse cx="262" cy="62" rx="3" ry="1.8"/><ellipse cx="284" cy="65" rx="3" ry="1.8"/></g><path d="M218 80q8 8 16 0t16 0 16 0 16 0 16 0 16 0 8 0v6H218z" fill="#6cc04a" stroke="#3f8f2a" stroke-width="1.5"/><rect x="222" y="86" width="100" height="9" fill="#d62839" rx="3"/><path d="M222 95h100l-6 8h-88z" fill="#ffc83d"/><rect x="224" y="101" width="96" height="13" rx="6" fill="#5b3220" stroke="#3a1f12" stroke-width="2"/><path d="M222 116h100c0 12-10 18-26 18h-48c-16 0-26-6-26-18z" fill="#d9903d" stroke="#a8631d" stroke-width="2.5"/></g>',
  other: '<defs><linearGradient id="gge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d62839"/><stop offset="1" stop-color="#1f5fd1"/></linearGradient></defs><rect width="400" height="150" fill="url(#gge)"/><text x="200" y="98" text-anchor="middle" font-size="64" font-weight="800" fill="#fff" font-family="sans-serif" direction="ltr">VS</text>',
};
Object.assign(ART, {"devices": "<defs><linearGradient id=\"g750\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1e3a5f\"/><stop offset=\"1\" stop-color=\"#3b82c4\"/></linearGradient></defs><rect width=\"400\" height=\"150\" fill=\"url(#g750)\"/><rect x=\"60\" y=\"38\" width=\"130\" height=\"80\" rx=\"8\" fill=\"#10151f\" stroke=\"#cfe3f7\" stroke-width=\"4\"/><rect x=\"68\" y=\"46\" width=\"114\" height=\"64\" fill=\"#4dd0e1\" opacity=\".7\"/><path d=\"M40 124h170l-10 10H50z\" fill=\"#cfe3f7\"/><rect x=\"250\" y=\"30\" width=\"62\" height=\"104\" rx=\"12\" fill=\"#10151f\" stroke=\"#f1f5f9\" stroke-width=\"4\"/><rect x=\"257\" y=\"42\" width=\"48\" height=\"76\" rx=\"3\" fill=\"#ffd54f\" opacity=\".85\"/><circle cx=\"281\" cy=\"126\" r=\"3.5\" fill=\"#f1f5f9\"/>", "anime": "<defs><linearGradient id=\"g506\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7b2d8e\"/><stop offset=\"1\" stop-color=\"#e8553a\"/></linearGradient><linearGradient id=\"straw\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f9e7b4\"/><stop offset=\"1\" stop-color=\"#e0b45c\"/></linearGradient><linearGradient id=\"brim\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efd28c\"/><stop offset=\"1\" stop-color=\"#c89540\"/></linearGradient></defs><rect width=\"400\" height=\"150\" fill=\"url(#g506)\"/><g fill=\"#fff\" opacity=\".16\"><circle cx=\"44\" cy=\"28\" r=\"3\"/><circle cx=\"352\" cy=\"122\" r=\"3\"/><circle cx=\"330\" cy=\"30\" r=\"2.5\"/><circle cx=\"96\" cy=\"126\" r=\"2.5\"/></g><g stroke=\"#fff\" opacity=\".12\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M18 132 92 58\"/><path d=\"M356 24 292 88\"/></g><ellipse cx=\"172\" cy=\"106\" rx=\"94\" ry=\"18\" fill=\"url(#brim)\" stroke=\"#b57f2e\" stroke-width=\"2.5\"/><path d=\"M114 100C114 58 140 36 172 36s58 22 58 64z\" fill=\"url(#straw)\" stroke=\"#b57f2e\" stroke-width=\"2.5\"/><path d=\"M115 74c17 9 36 13 57 13s40-4 57-13l1 16c-17 9-38 13-58 13s-41-4-58-13z\" fill=\"#d62839\"/><g transform=\"rotate(12 314 82)\"><path d=\"M314 26l13 40 40 13-40 13-13 40-13-40-40-13 40-13z\" fill=\"#d7dee6\" stroke=\"#7d8a97\" stroke-width=\"2.5\"/><path d=\"M314 26l13 40 40 13-53-13z\" fill=\"#eef3f8\" opacity=\".9\"/><circle cx=\"314\" cy=\"82\" r=\"9\" fill=\"#3d4a58\"/><circle cx=\"314\" cy=\"82\" r=\"4\" fill=\"#7b2d8e\"/></g>", "music": "<defs><linearGradient id=\"g575\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#121a3a\"/><stop offset=\"1\" stop-color=\"#6a2cc8\"/></linearGradient></defs><rect width=\"400\" height=\"150\" fill=\"url(#g575)\"/><g fill=\"#fff\" opacity=\".18\"><circle cx=\"50\" cy=\"28\" r=\"3\"/><circle cx=\"350\" cy=\"36\" r=\"2.5\"/><circle cx=\"330\" cy=\"120\" r=\"3\"/></g><path d=\"M130 100V40l120-16v60\" fill=\"none\" stroke=\"#fff\" stroke-width=\"7\" stroke-linejoin=\"round\"/><ellipse cx=\"112\" cy=\"104\" rx=\"22\" ry=\"16\" fill=\"#ffd54f\"/><ellipse cx=\"232\" cy=\"88\" rx=\"22\" ry=\"16\" fill=\"#ffd54f\"/><path d=\"M290 50q16 14 0 28M308 40q26 24 0 48\" fill=\"none\" stroke=\"#4dd0e1\" stroke-width=\"5\" stroke-linecap=\"round\"/>", "school": "<defs><linearGradient id=\"g260\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1b7f5c\"/><stop offset=\"1\" stop-color=\"#8fd18a\"/></linearGradient></defs><rect width=\"400\" height=\"150\" fill=\"url(#g260)\"/><rect x=\"90\" y=\"40\" width=\"140\" height=\"84\" rx=\"4\" fill=\"#0f3d2e\" stroke=\"#c58a4a\" stroke-width=\"6\"/><path d=\"M110 70h60M110 90h90\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".85\"/><path d=\"M262 120V54l30-12 30 12v66z\" fill=\"#ffd54f\" stroke=\"#a8631d\" stroke-width=\"3\"/><path d=\"M262 120v-66M292 120V42M322 120V54\" stroke=\"#a8631d\" stroke-width=\"2\"/><circle cx=\"292\" cy=\"68\" r=\"9\" fill=\"#fff\" stroke=\"#a8631d\" stroke-width=\"2\"/><path d=\"M80 130h250\" stroke=\"#c58a4a\" stroke-width=\"5\"/>", "misc": "<defs><linearGradient id=\"g5\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f59e0b\"/><stop offset=\"1\" stop-color=\"#ef4444\"/></linearGradient></defs><rect width=\"400\" height=\"150\" fill=\"url(#g5)\"/><circle cx=\"90\" cy=\"45\" r=\"22\" fill=\"#fff3a0\"/><g stroke=\"#fff3a0\" stroke-width=\"4\" stroke-linecap=\"round\"><path d=\"M90 10v8M90 72v8M55 45h8M117 45h8M65 20l6 6M109 64l6 6M115 20l-6 6M71 64l-6 6\"/></g><path d=\"M200 120c0-24 18-44 44-44 6-16 26-24 44-10 20 0 34 16 34 34 0 8-4 14-10 20z\" fill=\"#fff\" opacity=\".9\"/><g stroke=\"#ffd54f\" stroke-width=\"5\" stroke-linecap=\"round\"><path d=\"M240 130l-6 14M262 130l-6 14M284 130l-6 14\"/></g><text x=\"200\" y=\"64\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" fill=\"#fff\" font-family=\"sans-serif\" opacity=\".0\">?</text>"});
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
  const blocks = secs.map(s => {
    const list = byVotes(sections[s.id] || []);
    if (!list.length) return '';
    return `<section class="sec" data-sec="${esc(s.id)}"><div class="sec-h"><h2>${esc(secLabel(s.id))}<span class="cnt">${esc(t('cmpsN', { n: list.length }))}</span></h2></div><div class="cmp-list">${list.map(c => card(c, s.id)).join('')}</div></section>`;
  }).join('');
  return `<div class="hd-row"><h1>${t('title')}</h1>${toolsBar()}</div>${totalVotes() ? `<p class="total-votes">${esc(t('totalVotes', { n: totalVotes() }))}</p>` : ''}<p class="idea-box">${esc(t('homeIdea'))}</p>${st.session ? '' : `<p class="guest-hint">${esc(t('guestHint'))} <a href="#/account">${esc(t('navAccount'))}</a></p>`}${blocks || (cmpDataReady ? '' : skel(3))}`;
}
function sectionsPage() {
  return `<h1>${esc(t('sectionsTitle'))}</h1><p class="intro">${esc(t('sectionsIntro'))}</p><div class="sec-grid">${secs.map(s => `<a class="sec-card" href="#/s/${encodeURIComponent(s.id)}">${art(s.id)}<span class="sec-meta"><b>${esc(secLabel(s.id))}</b><span>${esc(t('cmpsN', { n: (sections[s.id] || []).length }))}</span></span></a>`).join('')}</div>`;
}
function sectionPage(id) {
  const s = secs.find(x => x.id === id); if (!s) return sectionsPage();
  const list = byVotes(sections[id] || []);
  return `<p class="backlink"><a href="#/sections">&larr; ${esc(t('navSections'))}</a></p><div class="sec-banner">${art(id)}</div><h1>${esc(secLabel(id))}</h1>${(!list.length && !cmpDataReady) ? `<div class="cmp-list" aria-busy="true">${skel(2)}</div>` : list.length ? `<ul class="cmp-rows">${list.map(c => `<li><a href="/c/${encodeURIComponent(c.id)}/"><span class="row-t"><b>${esc(cmpTitle(c))}</b><span>${esc(cntLine(c))}</span></span>${st.mine[c.id] ? `<span class="row-badge">${esc(t('votedBadge'))}</span>` : `<span class="row-go">${esc(t('openVote'))}</span>`}</a></li>`).join('')}</ul>` : `<p class="intro">${esc(t('noneInSection'))}</p>`}`;
}
let cmpDataReady = false;
const SK_CARD = '<div class="sk-card" aria-hidden="true"><div class="sk-row"><span class="sk-em"></span><span class="sk-vs"></span><span class="sk-em"></span></div><div class="sk-btns"><span class="sk-btn"></span><span class="sk-btn"></span></div><div class="sk-pills"><span class="sk-btn"></span><span class="sk-btn"></span></div></div>';
const skel = n => `<div class="sk-list" aria-hidden="true">${Array.from({ length: n }, () => SK_CARD).join('')}</div>`;
const PARAS = {"messi-ronaldo":"ميسي أسلوبه تحكم في الكورة ومراوغة وصناعة، ورونالدو سرعة وإنهاء وقوة واستمرارية على أعلى مستوى لسنين. ميسي قضى أغلب مسيرته في برشلونة وبعدها باريس سان جيرمان، ورونالدو لعب لمانشستر يونايتد وريال مدريد ويوفنتوس. الاتنين كسبوا دوري أبطال أوروبا والكرة الذهبية أكتر من مرة، والفرق إن ميسي بيصنع اللعبة ورونالدو بيحسمها. الاختيار بينهم بيرجع للإحساس اللي كل واحد بيديه لفريقه مش للأرقام.","real-barca":"برشلونة ارتبط بالاستحواذ والكرة القصيرة وبناء اللعب من الناشئين، وريال مدريد بالنتايج والسرعة في الهجمة والتعاقدات الكبيرة. ريال مدريد هو الأكثر تتويجًا بدوري أبطال أوروبا، وبرشلونة الأكثر تتويجًا بكأس ملك إسبانيا، والاتنين من أكبر أندية العالم. المواجهة بينهم هي الكلاسيكو اللي بيتفرج عليه العالم كله، ومحدش بيتفرج عليه عشان يتفرج على ماتش عادي. اللي بيختار واحد منهم غالبًا بيختار طريقة لعب وحكاية مش بس نادي.","ahly-zamalek":"الأهلي أكتر نادي مصري في عدد البطولات المحلية والأفريقية، والزمالك ليه قاعدة جماهيرية كبيرة وتاريخ طويل في البطولات كمان. ماتشهم هو قمة الدوري المصري، وأغلب المصريين عندهم رأي فيه من قبل ما يتفرجوا على ماتش واحد. الاختيار بينهم في مصر غالباً بيبدأ من البيت والتربية مش من الإحصائيات، وده اللي بيخلي المقارنة دي شخصية أكتر من أي مقارنة تانية على الموقع.","pubg-ff":"ببجي موبايل لعبة باتل رويال واقعية شوية: خرائط كبيرة، أسلحة وتعديلات كتير، والماتش بياخد وقت أطول. فري فاير أخف على الموبايلات الضعيفة، ماتشاتها أسرع وشخصياتها ليها قدرات خاصة، وعشان كده بقت مشهورة في مصر والهند وأمريكا اللاتينية أكتر. الاختيار بينهم بيعتمد على موبايلك وإنت عايز إيه: واقعية وصبر، ولا سرعة وماتش بيخلص بسرعة.","vanilla-choc":"الفانيليا نكهة هادية وريحتها بسيطة، وبتتاخد من قرون نبات الفانيليا، والشوكولاتة طعمها أقوى ومرّ شوية وبتتاخد من الكاكاو. الشوكولاتة بقت أساسية في حلويات كتير من الكيك للبوظة، والفانيليا هي الأساس اللي بيتحط عليه أي حاجة تانية. الاختيار هنا مش عن الأفضل، هو عن مزاجك في اللحظة: حاجة هادية ولا حاجة تقيلة وغنية.","gta5-6":"GTA V صدرت سنة 2013 وبقت واحدة من أشهر الألعاب في التاريخ، وبتلعبها بتلات شخصيات في مدينة لوس سانتوس، وبعدها بقت أونلاين عالم مفتوح بيكبر كل سنة. GTA VI هي الجزء اللي بعدها من نفس الشركة، والكلام عنها بقاله سنين وكل تفصيلة عنها بتتحول لخبر. الاختيار بينهم دلوقتي مش عادل لأن واحدة متاحة وبتتحدث من سنين، والتانية لسه الناس بتستنى تشوفها.","fifa-pes":"فيفا كانت اللعبة اللي الكل بيلعبها، ولما الاتفاق بين EA والاتحاد الدولي خلص سنة 2023 بقت اللعبة اسمها EA Sports FC بنفس اللعب تقريبًا. بيس من كونامي بقت eFootball مجانية، وأسلوبها بقى أهدى وأقرب للتكتيك وبناء الهجمة من السرعة. fifa مشهورة بالعروض والأطقم والتراخيص، وeFootball مشهورة إنها مجانية وخفيفة. الاختيار بيعتمد على إنت عايز تلعب أونلاين بسرعة ولا تحب تبني فريق وتلعب بخطط.","burger-pizza":"البرجر وجبة سريعة قطعة لحمة وخبز وإضافات، وبتتأكل بالإيد وسهل تاكلها وإنت ماشي. البيتزا طبق إيطالي بيتقسم بين ناس، وبتدي إحساس اللمة واللمة على نفس الصينية. البرجر بيشبعك لوحدك، والبيتزا بتحلى مع الصحاب، وده الفرق الحقيقي بينهم مش الطعم. الاختيار بينهم بيعتمد على إنت لوحدك ولا مع ناس، وجعان بسرعة ولا قاعد على مهل.","ketchup-mayo":"الكاتشب طماطم وحلو وحامض شوية، وبيقطع طعم الأكل الدهني زي البرجر والبطاطس. المايونيز بيض وزيت، طعمه هادي ودسم وبيلزق مع الساندوتشات والفرايز. الكاتشب هو الأشهر عالميًا، والمايونيز بيدخل في حاجات كتير من غير ما تحس. الاختيار بينهم بيرجع لطعمك أنت، وممكن تتخانقوا عليه إنت وصاحبك عادي.","kunafa-basbousa":"الكنافة شعيرات رفيعة أو خيوط مفرومة، وبتتحشى قشطة أو مكسرات وبتتسقى بشربات. البسبوسة سميد وبيتسقى شربات، وبتبقى أنشف شوية وطعمها زبدة وسميد. الكنافة ليها حضور في رمضان والأعياد أكتر، والبسبوسة بتتقدم على طول ومش محتاجة مناسبة. الاختيار بينهم طعم وذاكرة، مش سعر ولا مكونات.","coffee-tea":"القهوة بتركيز كافيين أعلى، وبتنشط أسرع، وطعمها مر بيتظبط بالسكر أو اللبن. الشاي أخف وبيتشرب على مهل، وبيبقى عادة يومية في البيت المصري الصبح وبعد الأكل. القهوة ليها طرق تحضير كتير من التركي للإسبريسو، والشاي بيتحكم في قوته على حسب وقت النقع. الاختيار بينهم غالبًا بيرجع للي جسمك اتعود عليه.","ps-xbox":"البلايستيشن من سوني وليها حصريات مشهورة زي سبايدرمان وجاد أوف وور، وأغلب اللاعبين في مصر والشرق الأوسط بيلعبوا عليها. الإكس بوكس من مايكروسوفت وبتعتمد على خدمة Game Pass اللي بتديك مكتبة ألعاب باشتراك شهري. الفرق الحقيقي في الألعاب اللي بتلعبها وفي صحابك بيلعبوا على إيه، لأن اللعب الجماعي بقى أهم من الجهاز. الاختيار بينهم قرار اجتماعي أكتر منه تقني.","pc-laptop":"الكمبيوتر المكتبي أقوى بنفس السعر، وبتقدر تغيّر فيه أي قطعة لوحدك، والتبريد فيه أحسن. اللابتوب بيتنقل معاك، وبيشتغل على البطارية، بس صعب تطوره وسعره في الأداء أغلى. لو شغلك أو دراستك محتاجة تتنقل بيه، اللابتوب هو الحل، ولو الألعاب والتطوير الشغل الأساسي، الكمبيوتر بيديك أكتر. الاختيار بينهم بيرجع لإنت هتتنقل بيه قد إيه.","iphone-android":"الآيفون بيعتمد على نظام iOS المقفول من آبل، وبياخد تحديثات سنين طويلة، وكل حاجة فيه متظبطة مع بعضها. الأندرويد مفتوح وأجهزته من شركات كتير، وبيقدر يبقى رخيص أو غالي جدًا، وبيسمح تظبيط أكتر. الآيفون بيدي إحساس ثابت على كل الأجهزة، والأندرويد بيدي حرية واختيارات أكتر. الاختيار بينهم في مصر غالبًا بيرجع للعيلة والصحاب، لأن الملفات والفيديو بيتشاركوا بين نفس النظام.","dbz-naruto":"دراغون بول بدأت سنة 1989 وحكايتها جوكو من طفل بيتدرب لحد ما بقى أقوى مقاتل في الكون، وأسلوبها قتال وطاقة وتطور قوة على مدار أجزاء طويلة. ناروتو بدأت سنة 1999 وحكايتها نينجا طفل منبوذ بيحلم يبقى زعيم قريته، وأسلوبها تدريب وخطط ومهام وأصدقاء. دراغون بول أقرب للقتال الخالص والطاقة العالية، وناروتو أقرب للحكاية والعلاقات والمهام. الاختيار بينهم بيرجع لأنمي اتفرجت عليه الأول، وده اللي بيفضل في الدماغ.","amr-tamer":"عمرو دياب من أكبر نجوم البوب في مصر والوطن العربي، وأغانيه بقالها سنين بتتصدر وتتسمع في الأفراح والمواصلات. تامر حسني بيجمع بين الغنا والتمثيل، وأغانيه أقرب للحب والشباب وأفلامه مشهورة عند جيل كامل. الاتنين بيعملوا حفلات كبيرة، والفرق في نوع الأغنية نفسها: عمرو دياب أقرب للموسيقى الراقصة والتوزيع، وتامر أقرب للكلمة والحكاية. الاختيار بينهم بيرجع لجيلك وإنت سمعت مين الأول.","kabonga-morshedy":"إسلام كابونجا وحمو المرشدي من نجوم المهرجانات في مصر، وأغانيهم بقت بتتسمع في الشارع والمواصلات والأفراح الشعبية. كابونجا صوته وطريقة غناه أقرب للشوارع والأغاني السريعة، والمرشدي ليه أغاني كتير بتتنطط في الأفراح ومشاهدته عالية على يوتيوب. الاتنين بيمثلوا جيل من الموسيقى اللي اترفضت الأول وبعدها بقت في كل حتة. الاختيار بينهم بيرجع للأغنية اللي بتفتكرها أول ما تسمع الاسم.","rap-mahragan":"الراب بيتكتب كلام كتير ومتراكم على إيقاع، وأصله أمريكي، والنسخة المصرية منه بقت ليها نجومها وحفلاتها ومهرجاناتها. المهرجانات موسيقى شعبية سريعة، كلماتها أقل وكلامها أقرب للشارع والرقص، وبتتسمع في الأفراح والمواصلات. الراب أقرب للنقد والكلام الكتير، والمهرجانات أقرب للطاقة والرقص. الاختيار بينهم بيرجع لإنت عايز تسمع كلام ولا تتنطط.","ilmi-adabi":"علمي بيدخل فيه رياضة وفيزيا وكيميا وأحياء، وبيفتح كليات الطب والهندسة والعلوم. أدبي بيدخل فيه تاريخ وجغرافيا وفلسفة واجتماع، وبيفتح كليات الحقوق والتجارة والآداب والإعلام. الاختيار بينهم مش عن الأصعب والأسهل، هو عن إنت شاطر في إيه وبتحب تفكر إزاي. كتير من الناس بيختاروا علمي عشان \"أضمن\" وبعدين يكتشفوا إنهم بيحبوا حاجة تانية، وده اللي بيخلي المقارنة دي مهمة.","amm-bac":"الثانوية العامة نظام واحد لكل الطلبة، بمواد ثابتة ومجموع واحد بيحدد الكلية. البكالوريا نظام بيسمح للطالب يختار مسار ومواد أكتر، وبيتغير فيه شكل الامتحانات والمجموع. الثانوية العامة مفهومة لكل الناس وخريجيها كتير، والبكالوريا لسه جديدة والناس بتسأل عنها. الاختيار بينهم بيرجع لنظام السنة اللي إنت فيها وللمواد اللي بتحبها.","sena-tegari":"الثانوي الصناعي بيدرس ورش وميكانيكا وكهربا وبيطلع فني بيشتغل بإيده، وليه تدريب عملي في مصانع وشركات. الثانوي التجاري بيدرس محاسبة وإدارة وتجارة وكمبيوتر، وبيطلع لمكاتب وحسابات وبيع. الصناعي سوقه أوسع في المصانع والورش، والتجاري أقرب للشغل المكتبي والمحلات والشركات. الاختيار بينهم بيرجع لطبيعة الشغل اللي تتخيل نفسك فيه بعد سنين.","summer-winter":"الصيف حر وطويل النهار، والناس بتبقى عايزة بحر وخروجات ومشروبات ساقعة. الشتا برد وليل طويل، وبيبقى فيه بطاطين وشاي ولمة في البيت. الصيف بيرتبط بالإجازة والمصيف، والشتا بالمدرسة والشغل والراحة. الاختيار بينهم غالبًا مش عن الجو نفسه، هو عن الذكريات اللي كل واحد مرتبط بيها.","home-out":"قعدة البيت راحة ومفيش مواصلات ومصاريف، وبتقدر تعمل فيها اللي إنت عايزه من غير مكياج ولا ترتيب. الخروجة بتغير المزاج وبتشوف فيها ناس وبتاكل حاجة برة، وبتكسر الروتين. في مصر الخروجة بتحتاج ترتيب ومواصلات ومصاريف، والقعدة في البيت بتحتاج مزاج. الاختيار بينهم بيرجع لطاقتك النهارده، مش لقاعدة ثابتة."};
function cmpPage(id) {
  const f = findCmp(id); if (!f) return cmpDataReady ? sectionsPage() : `<div class="cmp-list" aria-busy="true">${skel(1)}</div>`;
  const para = PARAS[id] || '';
  return `<div class="hd-row"><div class="site-name"><a class="home-link" href="/">${t('title')}</a></div>${toolsBar()}</div><p class="backlink"><a href="#/s/${encodeURIComponent(f.sec)}">&larr; ${esc(secLabel(f.sec))}</a></p><div class="cmp-list">${compare(f.c, f.sec)}</div>${para ? `<section class="about-cmp"><h1>${esc(cmpTitle(f.c))}</h1><p>${esc(para)}</p></section>` : ''}`;
}
function mePage() {
  const done = allCmps().filter(x => st.mine[x.c.id]);
  const labelOf = (c, k) => ({ a: nm(c.a), b: nm(c.b), both: t('both'), none: t('neither') }[k]);
  const body = done.length ? `<div class="cmp-list">${done.map(({ c, sec }) => `<section class="cmp my-card" data-sec="${sec}"><h2>${esc(cmpTitle(c))}</h2><p class="cmp-done">${esc(t('yourChoice', { label: labelOf(c, st.mine[c.id]) }))}</p>${resultsBlock(c)}</section>`).join('')}</div>` : `<p class="intro">${esc(t('myEmpty'))}</p><p><a class="btn linkbtn" href="#/sections">${esc(t('myGoto'))}</a></p>`;
  return `<h1>${esc(t('myTitle'))}</h1>${body}`;
}
function accountPage() {
  return `<h1>${esc(t('accountTitle'))}</h1>${authBox()}${toolsBar()}<footer class="cred"><p class="cred-line"><a href="#/credits">حقوق الصور / Photo credits</a></p></footer><p class="terms-link"><a href="terms.html">${esc(t('termsLink'))}</a></p>`;
}

const SUPCATS = { idea: ['feature', 'improve', 'other'], problem: ['login', 'vote', 'other'] };
const CATLBL = { feature: 'catFeature', improve: 'catImprove', other: 'catOther', login: 'catLogin', vote: 'catVote' };
st.sup = { idea: { cat: '', text: '', msg: '', ok: false, busy: false }, problem: { cat: '', text: '', msg: '', ok: false, busy: false } };

const gname = g => (g.nameKey && S[g.nameKey] ? t(g.nameKey) : g.name);
function gamesPage() {
  const out = GAMES.filter(g => g.published && g.downloadable);
  const soon = GAMES.filter(g => g.published && !g.downloadable);
  const cards = out.map(g => {
    const size = g.sizeMB ? t('gameSizeMB', { n: g.sizeMB }) : '';
    const ver = g.version ? t('gameVersion', { v: g.version }) + (g.build ? ' · ' + t('gameBuild', { b: g.build }) : '') : '';
    return `<article class="game-card">
      <span class="game-icon" aria-hidden="true">${g.iconUrl ? `<img src="${esc(g.iconUrl)}" alt="">` : (g.icon || '🎮')}</span>
      <div class="game-body">
        <h2 class="game-name">${esc(gname(g))}</h2>
        <p class="game-desc">${esc(g.tagline)}</p>
        <p class="game-meta">${ver ? `<span class="game-chip">${esc(ver)}</span>` : ''}<span class="game-chip" data-size-for="${esc(g.id)}">${esc(size)}</span></p>
        <a class="game-btn" href="${esc(g.apk)}" download rel="noopener">${DL_ICON}<span>${esc(t('gameDownload'))}</span></a>
      </div>
    </article>`;
  }).join('');
  const teasers = soon.map(g => `<div class="game-soon">
      ${g.iconUrl ? `<img class="game-soon-ico" src="${esc(g.iconUrl)}" alt="">` : `<span class="game-soon-ico" aria-hidden="true">${g.icon || '🎮'}</span>`}
      <b class="game-soon-name">${esc(gname(g))}</b>
      <span class="game-soon-tag"><i aria-hidden="true"></i>${esc(t('gameSoon'))}<i aria-hidden="true"></i></span>
    </div>`).join('');
  return `<h1>${esc(t('navGames'))}</h1>
  <section class="games-banner">
    <span class="gb-ico" aria-hidden="true">${icon('games')}</span>
    <p class="gb-lead">${esc(t('gamesLead'))}</p>
    <p class="gb-sub">${esc(t('gamesSub'))}</p>
  </section>
  ${teasers}
  ${cards}`;
}

function fmtSize(b) {
  if (!b) return '';
  if (b >= 1048576) return t('gameSizeMB', { n: (b / 1048576).toFixed(1) });
  return t('gameSizeKB', { n: Math.max(1, Math.round(b / 1024)) });
}
async function refreshGameSizes() {
  const chips = [...document.querySelectorAll('[data-size-for]')];
  for (const chip of chips) {
    const g = GAMES.find(x => x.id === chip.dataset.sizeFor);
    if (!g || !g.apk) continue;
    try {
      const r = await fetch(g.apk, { method: 'HEAD', cache: 'no-store' });
      const len = Number(r.headers.get('content-length'));
      if (len > 0) chip.textContent = fmtSize(len);
    } catch (e) {}
  }
}
const DL_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v10"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M5 19h14"/></svg>';

function supportPage() {
  const card = (to, ico, k, sub) => `<a class="sec-card sup-card" href="#${to}"><span class="sup-ico" aria-hidden="true">${ico}</span><span class="sup-t"><b>${esc(t(k))}</b><span>${esc(t(sub))}</span></span><span class="sup-arrow" aria-hidden="true">&rsaquo;</span></a>`;
  return `<h1>${esc(t('supTitle'))}</h1><p class="intro">${esc(t('supIntro'))}</p><div class="sup-list">${card('/games', icon('games'), 'supGames', 'supGamesSub')}${card('/support/idea', '💡', 'supIdea', 'supIdeaSub')}${card('/support/problem', '🛠️', 'supProblem', 'supProbSub')}${card('/support/faq', '❓', 'supFaq', 'supFaqSub')}</div><div class="share-block">${shareBtn('site')}</div>`;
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
let STATIC_TAIL = null;
function staticTail() {
  if (STATIC_TAIL) return STATIC_TAIL;
  const out = [];
  const push = el => { if (!el || el === root || el.tagName === 'SCRIPT' || el.contains(root)) return; out.push(el); };
  if (root.parentElement && root.parentElement !== document.body) [...root.parentElement.children].forEach(push);
  [...document.body.children].forEach(push);
  STATIC_TAIL = out;
  return out;
}
function render() {
  applyTheme();
  const r = parseRoute();
  const active = document.activeElement && document.activeElement.name;
  let body, nav;
  if (r.name === 'credits') { body = creditsPage(); nav = 'account'; }
  else if (r.name === 'sections') { body = sectionsPage(); nav = 'sections'; }
  else if (r.name === 'section') { body = sectionPage(r.id); nav = 'sections'; }
  else if (r.name === 'cmp') { body = cmpPage(r.id); nav = ''; }
  else if (r.name === 'me') { body = mePage(); nav = 'me'; }
  else if (r.name === 'account') { body = accountPage(); nav = 'account'; }
  else if (r.name === 'games') { body = gamesPage(); nav = ''; }
  else if (r.name === 'support') { body = supportPage(); nav = 'support'; }
  else if (r.name === 'sform') { body = formPage(r.kind); nav = 'support'; }
  else if (r.name === 'faq') { body = faqPage(); nav = 'support'; }
  else { body = homePage(); nav = 'home'; }
  const scPrev = root.querySelector('.scroller');
  const keepScroll = scPrev ? scPrev.scrollTop : 0;
  root.innerHTML = `<div class="scroller">${body}</div>` + botbar(nav) + (r.name === 'credits' ? '' : welcomeBox()) + shareFallbackBox();
  const scNow = root.querySelector('.scroller');
  if (scNow) {
    const tail = staticTail();
    if (r.name === 'home') { tail.forEach(el => { el.hidden = false; scNow.appendChild(el); }); }
    else { tail.forEach(el => { el.hidden = true; }); }
    if (keepScroll) scNow.scrollTop = keepScroll;
  }
  if (r.name === 'games') setTimeout(refreshGameSizes, 0);
  const vp = location.pathname + (location.hash || '');
  if (vp !== lastView) { lastView = vp; logView(vp); }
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
  if (e.target && e.target.id === 'sharefb') { st.share = null; return render(); }
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.share) { const p = b.dataset.share.split('|'); return doShare(p[0], p[1]); }
  if (b.dataset.shareimg) return shareResultImage(b.dataset.shareimg);
  if (b.dataset.act === 'share-close') { st.share = null; return render(); }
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
window.addEventListener('hashchange', () => {
  if (CMP_PATH) { const h = location.hash.replace(/^#/, ''); location.replace('/#' + (h || '/')); return; }
  if (!location.hash.startsWith('#/support/')) { ['idea', 'problem'].forEach(k => { st.sup[k].ok = false; }); } render(); const sc = root.querySelector('.scroller'); if (sc) sc.scrollTop = 0; else window.scrollTo(0, 0); });
sb.auth.onAuthStateChange((ev, session) => {
  const was = st.session && st.session.user.id; st.session = session;
  if (ev === 'INITIAL_SESSION' || ev === 'SIGNED_IN' || ev === 'SIGNED_OUT') setTimeout(async () => { if ((session && session.user.id) !== was || ev === 'INITIAL_SESSION') { st.pending = {}; st.authMsg = ''; await loadMine(); } render(); }, 0);
});
if (!CMP_PATH && location.hash.indexOf('#/c/') === 0) {
  const legacyId = decodeURIComponent(location.hash.slice(4).split('?')[0].split('/')[0]);
  if (legacyId) location.replace('/c/' + encodeURIComponent(legacyId) + '/');
}
loadSections().then(loadComparisons).then(() => { cmpDataReady = true; return loadImageCredits(); }).then(loadTotals).then(render).catch(() => render());
render();

// live results: poll counts only (no personal data) while the tab is visible
setInterval(async () => {
  if (document.hidden || !st.session || st.busy) return;
  const ids = Object.keys(st.mine); if (!ids.length) return;
  const before = JSON.stringify(st.results);
  await Promise.all(ids.map(loadResult));
  if (JSON.stringify(st.results) !== before && !(document.activeElement && /INPUT/.test(document.activeElement.tagName))) render();
}, 5000);
