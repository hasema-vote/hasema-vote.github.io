import { SUPABASE_URL, SUPABASE_KEY } from './config.js';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { storageKey: 'sb-admin-session' } });
const root = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NAMES = { 'messi-ronaldo': 'ميسي × رونالدو', 'real-barca': 'ريال × برشلونة', 'ahly-zamalek': 'الأهلي × الزمالك', 'pubg-ff': 'ببجي × فري فاير', 'vanilla-choc': 'فانيليا × شوكولاتة' };
const st = { session: null, stats: null, msg: '', cmps: [], users: [], daily: [] };
const fmtT = s => { try { return new Date(s).toLocaleString('ar-EG', { timeZone: 'Africa/Cairo', dateStyle: 'short', timeStyle: 'short' }); } catch (e) { return String(s); } };
async function loadExtra() { const [u, d] = await Promise.all([sb.rpc('admin_users'), sb.rpc('admin_daily')]); st.users = (u.data || []).slice().reverse(); st.daily = d.data || []; }
const SEC = { football: 'عالم الكورة', games: 'الألعاب', food: 'الأكل' };
async function load() {
  const { data, error } = await sb.rpc('admin_stats');
  if (error) { st.stats = null; st.cmps = []; st.msg = 'غير مصرح لك بالدخول هنا.'; } else {
    st.stats = data; st.msg = '';
    const c = await sb.from('comparisons').select('*').order('section').order('pos'); st.cmps = c.data || [];
    await loadExtra();
  }
  render();
}
function render() {
  if (!st.session) {
    root.innerHTML = `<h1>لوحة المالك</h1><div class="auth"><form class="auth-form" id="f"><input name="email" type="email" placeholder="Email" dir="ltr" autocomplete="username"><input name="password" type="password" placeholder="Password" dir="ltr" autocomplete="current-password"></form><div class="auth-btns"><button class="btn" id="login">دخول</button></div>${st.msg ? `<p class="msg">${esc(st.msg)}</p>` : ''}</div>`;
    return;
  }
  const s = st.stats;
  root.innerHTML = `<h1>لوحة المالك</h1><div class="auth-btns"><button class="btn ghost" id="refresh">تحديث</button><button class="btn ghost" id="logout">خروج</button></div>${st.msg ? `<p class="msg">${esc(st.msg)}</p>` : ''}${s ? `
  <div class="stats"><div class="stat"><span>المسجلين</span><b>${s.users}</b></div><div class="stat"><span>اللي صوّتوا</span><b>${s.voters}</b></div><div class="stat"><span>إجمالي الأصوات</span><b>${s.votes}</b></div></div>
  <table><thead><tr><th>المقارنة</th><th>أ</th><th>ب</th><th>الاتنين</th><th>ولا واحد</th><th>الكل</th></tr></thead><tbody>${Object.keys(NAMES).map(id => { const r = s.per.find(x => x.comparison_id === id) || { a: 0, b: 0, both: 0, none: 0, total: 0 }; return `<tr><td>${NAMES[id]}</td><td>${r.a}</td><td>${r.b}</td><td>${r.both}</td><td>${r.none}</td><td>${r.total}</td></tr>`; }).join('')}</tbody></table>
  <div class="auth-btns"><button class="btn ghost" id="copyres">نسخ النتايج</button></div>
  <h2>الحسابات (${st.users.length}) - الأحدث الأول</h2>
  <table><thead><tr><th>الإيميل</th><th>الطريقة</th><th>وقت التسجيل</th><th>أصواته</th></tr></thead><tbody>${st.users.map(u => `<tr><td dir="ltr">${esc(u.email || '-')}</td><td>${esc(u.provider === 'google' ? 'جوجل' : 'إيميل')}</td><td>${esc(fmtT(u.created_at))}</td><td>${u.votes}</td></tr>`).join('')}</tbody></table>
  <h2>الأصوات حسب اليوم</h2>
  <table><thead><tr><th>اليوم</th><th>الأصوات</th><th>الناس</th></tr></thead><tbody>${st.daily.map(d => `<tr><td>${esc(d.day)}</td><td>${d.votes}</td><td>${d.voters}</td></tr>`).join('') || '<tr><td colspan="3">لسه مفيش</td></tr>'}</tbody></table>
  <h2>المحتوى</h2>
  ${st.cmps.map(c => `<div class="auth" style="margin-bottom:8px"><p><b>${esc(SEC[c.section])}</b> · ${c.builtin ? esc(NAMES[c.id] || c.id) : ''} ${c.published ? '✅ منشور' : '📝 مسودة (مش ظاهر للناس)'}</p>
    ${c.builtin ? '' : `<div class="auth-form"><input data-f="a_name" data-id="${esc(c.id)}" value="${esc(c.a_name || '')}" placeholder="الاسم الأحمر"><input data-f="b_name" data-id="${esc(c.id)}" value="${esc(c.b_name || '')}" placeholder="الاسم الأزرق"></div>`}
    <div class="auth-btns">${c.builtin ? '' : `<button class="btn ghost" data-save="${esc(c.id)}">حفظ المسودة</button>`}<button class="btn" data-pub="${esc(c.id)}" data-to="${!c.published}">${c.published ? 'إخفاء عن الناس' : 'نشر للناس'}</button>${c.builtin ? '' : `<button class="btn ghost" data-del="${esc(c.id)}">حذف</button>`}</div></div>`).join('')}
  <div class="auth"><p><b>مقارنة جديدة</b> (تتحفظ كمسودة، وتظهر للناس لما تضغط نشر)</p><div class="auth-form"><input id="n_a" placeholder="الاسم الأحمر"><input id="n_b" placeholder="الاسم الأزرق"></div><div class="auth-form"><select id="n_s" style="min-height:44px">${Object.keys(SEC).map(k => `<option value="${k}">${SEC[k]}</option>`).join('')}</select><button class="btn" id="n_add">أضف كمسودة</button></div></div>
  <h2>إعادة التصويت</h2><div class="auth-btns"><button class="btn ghost" id="rmine">امسح أصواتي أنا</button><button class="btn ghost" id="rall">امسح كل الأصوات</button></div>` : ''}`;
}
root.addEventListener('click', async e => {
  const id = e.target.id;
  if (id === 'login') { const f = document.getElementById('f'); const { error } = await sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value }); if (error) { st.msg = 'الإيميل أو كلمة السر غلط.'; render(); } }
  if (id === 'logout') await sb.auth.signOut();
  if (id === 'refresh') load();
  if (id === 'copyres' && st.stats) { const s = st.stats; const txt = ['المقارنة الحاسمة - النتايج', `المسجلين: ${s.users} | اللي صوّتوا: ${s.voters} | الأصوات: ${s.votes}`, ...Object.keys(NAMES).map(k => { const r = s.per.find(x => x.comparison_id === k) || { a: 0, b: 0, both: 0, none: 0 }; return `${NAMES[k]}: أحمر ${r.a} | أزرق ${r.b} | الاتنين ${r.both} | ولا واحد ${r.none}`; })].join('\n'); try { await navigator.clipboard.writeText(txt); st.msg = 'اتنسخت النتايج.'; } catch (err) { st.msg = 'المتصفح منع النسخ.'; } render(); }
  const b = e.target.closest('button');
  if (b && b.dataset.pub) { const { error } = await sb.from('comparisons').update({ published: b.dataset.to === 'true', updated_at: new Date().toISOString() }).eq('id', b.dataset.pub); st.msg = error ? 'مفيش صلاحية.' : (b.dataset.to === 'true' ? 'اتنشرت للناس.' : 'اتخبّت عن الناس.'); load(); return; }
  if (b && b.dataset.save) { const a = document.querySelector(`[data-f=a_name][data-id="${b.dataset.save}"]`).value.trim(), bb = document.querySelector(`[data-f=b_name][data-id="${b.dataset.save}"]`).value.trim(); const { error } = await sb.from('comparisons').update({ a_name: a, b_name: bb, updated_at: new Date().toISOString() }).eq('id', b.dataset.save); st.msg = error ? 'مفيش صلاحية.' : 'اتحفظت.'; load(); return; }
  if (b && b.dataset.del && confirm('تحذف المقارنة دي؟ (أصواتها هتفضل في القاعدة)')) { const { error } = await sb.from('comparisons').delete().eq('id', b.dataset.del); st.msg = error ? 'مفيش صلاحية.' : 'اتحذفت.'; load(); return; }
  if (id === 'n_add') { const a = document.getElementById('n_a').value.trim(), bb = document.getElementById('n_b').value.trim(); if (!a || !bb) { st.msg = 'اكتب الاسمين.'; render(); return; } const sec = document.getElementById('n_s').value; const cid = 'c-' + Math.random().toString(36).slice(2, 10); const { error } = await sb.from('comparisons').insert({ id: cid, section: sec, pos: 100 + st.cmps.length, a_name: a, b_name: bb, builtin: false, published: false }); st.msg = error ? 'مفيش صلاحية.' : 'اتضافت كمسودة.'; load(); return; }
  if (id === 'rmine' && confirm('تمسح أصواتك إنت بس؟')) { const { error } = await sb.rpc('admin_reset_mine'); st.msg = error ? 'مفيش صلاحية.' : 'اتمسحت أصواتك.'; load(); }
  if (id === 'rall' && prompt('ده هيمسح أصوات كل الناس ومينفعش يرجع. اكتب RESET للتأكيد') === 'RESET') { const { error } = await sb.rpc('admin_reset_all'); st.msg = error ? 'مفيش صلاحية.' : 'اتمسحت كل الأصوات.'; load(); }
});
sb.auth.onAuthStateChange((ev, session) => { st.session = session; setTimeout(() => { if (session) load(); else { st.stats = null; render(); } }, 0); });
render();

// live stats: refresh every 4s while visible and not typing
setInterval(async () => {
  if (document.hidden || !st.session || !st.stats) return;
  const a = document.activeElement; if (a && /INPUT|SELECT|TEXTAREA/.test(a.tagName)) return;
  const { data, error } = await sb.rpc('admin_stats');
  if (!error && JSON.stringify(data) !== JSON.stringify(st.stats)) { st.stats = data; await loadExtra(); render(); }
}, 4000);
