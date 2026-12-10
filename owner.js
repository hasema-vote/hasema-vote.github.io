import { SUPABASE_URL, SUPABASE_KEY } from './config.js';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { storageKey: 'sb-admin-session' } });
const root = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NAMES = { 'messi-ronaldo': 'ميسي × رونالدو', 'real-barca': 'ريال × برشلونة', 'ahly-zamalek': 'الأهلي × الزمالك', 'pubg-ff': 'ببجي × فري فاير', 'vanilla-choc': 'فانيليا × شوكولاتة' };
const BUILTIN_SECS = { football: 'عالم الكورة', games: 'الألعاب', food: 'الأكلات والمشروبات' };
const st = { fb: [], session: null, stats: null, msg: '', cmps: [], users: [], daily: [], visits: [], views: [], secs: [], dirty: false, busy: false };
const fmtT = s => { try { return new Date(s).toLocaleString('ar-EG', { timeZone: 'Africa/Cairo', dateStyle: 'short', timeStyle: 'short' }); } catch (e) { return String(s); } };
const cmpLabel = c => (c.builtin ? (NAMES[c.id] || c.id) : `${c.a_name || '؟'} × ${c.b_name || '؟'}`);
const secName = id => { const s = st.secs.find(x => x.id === id); return s ? s.name : (BUILTIN_SECS[id] || id); };
async function loadExtra() {
  const since = new Date(Date.now() - 7 * 86400000).toISOString();
  const [u, d, v, fbr, pv] = await Promise.all([sb.rpc('admin_users'), sb.rpc('admin_daily'), sb.rpc('admin_visits'), sb.rpc('admin_feedback'), sb.from('page_views').select('path,ref_host,visit_id,created_at').gte('created_at', since).order('created_at', { ascending: false }).limit(5000)]);
  st.fb = (fbr && fbr.data) || []; st.users = (u.data || []).slice().reverse(); st.daily = d.data || []; st.visits = v.data || []; st.views = (pv && pv.data) || [];
}
const srcOf = h => { if (!h) return 'مباشر أو مصدر غير معروف'; const x = String(h).toLowerCase(); if (/google|bing|duckduckgo|yahoo|ecosia|yandex/.test(x)) return 'بحث جوجل'; if (/wa\.me|whatsapp|t\.me|telegram|facebook|instagram|t\.co|twitter|x\.com/.test(x)) return 'سوشيال (واتساب/تليجرام/إكس)'; return 'لينك من موقع تاني'; };
const pageLabel = p => p === '/' ? 'الرئيسية' : (p.indexOf('/#/sections') === 0 ? 'الأقسام' : (p.indexOf('/c/') === 0 ? 'صفحة مقارنة' : p));
async function loadSections() { const { data } = await sb.from('sections').select('*').order('pos'); st.secs = data || []; }
async function load(msg) {
  const { data, error } = await sb.rpc('admin_stats');
  if (error) { st.stats = null; st.cmps = []; st.msg = 'غير مصرح لك بالدخول هنا.'; } else {
    st.stats = data;
    const c = await sb.from('comparisons').select('*').order('section').order('pos'); st.cmps = c.data || [];
    await Promise.all([loadExtra(), loadSections()]);
    if (!st.secs.length) st.secs = Object.keys(BUILTIN_SECS).map((k, i) => ({ id: k, name: BUILTIN_SECS[k], pos: (i + 1) * 10, published: true }));
  }
  st.dirty = false;
  if (typeof msg === 'string') st.msg = msg; else if (!error) st.msg = '';
  render();
}

/* ---------- images ---------- */
async function shrink(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type || '')) throw new Error('نوع الصورة مش مدعوم. استخدم JPG أو PNG أو WebP.');
  if (file.size > 8 * 1024 * 1024) throw new Error('الصورة كبيرة أوي. أقصى حجم 8 ميجا.');
  let bmp;
  try { bmp = await createImageBitmap(file); } catch (e) { throw new Error('مش عارف أقرا الصورة دي.'); }
  const max = 1000;
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  c.getContext('2d').drawImage(bmp, 0, 0, w, h);
  if (bmp.close) bmp.close();
  const toBlob = q => new Promise(r => c.toBlob(r, 'image/jpeg', q));
  let blob = await toBlob(0.82);
  if (blob && blob.size > 700 * 1024) blob = await toBlob(0.62);
  if (!blob) throw new Error('مش عارف أجهز الصورة.');
  return blob;
}
async function putImg(file) {
  const blob = await shrink(file);
  const name = 'cmp/' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8) + '.jpg';
  const up = await sb.storage.from('images').upload(name, blob, { contentType: 'image/jpeg', cacheControl: '31536000', upsert: false });
  if (up.error) throw new Error('الرفع فشل: ' + (up.error.message || ''));
  return sb.storage.from('images').getPublicUrl(name).data.publicUrl;
}
/* ---------- best-effort image metadata (EXIF / PNG text) ---------- */
const TAGNAMES = { 0x010E: 'ImageDescription', 0x010F: 'Make', 0x0110: 'Model', 0x0131: 'Software', 0x013B: 'Artist', 0x8298: 'Copyright', 0x9003: 'DateTimeOriginal', 0x9286: 'UserComment' };
function parseTiff(b, out) {
  if (b.length < 8) return;
  const le = b[0] === 0x49 && b[1] === 0x49;
  const u16 = o => le ? (b[o] | (b[o + 1] << 8)) : ((b[o] << 8) | b[o + 1]);
  const u32 = o => le ? (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0 : ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;
  const readIfd = off => {
    if (off <= 0 || off + 2 > b.length) return;
    const n = u16(off);
    if (n > 200) return;
    for (let k = 0; k < n; k++) {
      const e = off + 2 + k * 12;
      if (e + 12 > b.length) return;
      const tag = u16(e), type = u16(e + 2), cnt = u32(e + 4);
      const unit = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 }[type] || 1;
      const size = unit * cnt;
      let vo = e + 8;
      if (size > 4) vo = u32(e + 8);
      if (tag === 0x8769) { readIfd(u32(e + 8)); continue; }
      if (type === 2 && TAGNAMES[tag]) {
        let str = '';
        for (let q = 0; q < cnt && vo + q < b.length; q++) { const c = b[vo + q]; if (!c) break; str += String.fromCharCode(c); }
        if (str.trim()) out[TAGNAMES[tag]] = str.trim().slice(0, 140);
      }
      if (type === 7 && tag === 0x9286 && cnt > 8) {
        let str = '';
        for (let q = 8; q < cnt && vo + q < b.length; q++) { const c = b[vo + q]; if (!c) continue; str += String.fromCharCode(c); }
        if (str.trim()) out.UserComment = str.trim().slice(0, 140);
      }
    }
  };
  readIfd(u32(4));
}
async function metaHint(file) {
  const tags = {};
  try {
    const buf = new Uint8Array(await file.arrayBuffer());
    if (buf[0] === 0xFF && buf[1] === 0xD8) {
      let i = 2;
      while (i + 4 < buf.length) {
        if (buf[i] !== 0xFF) { i++; continue; }
        const m = buf[i + 1];
        if (m === 0xD9 || m === 0xDA) break;
        const len = (buf[i + 2] << 8) | buf[i + 3];
        if (len < 2) break;
        if (m === 0xE1 && buf[i + 4] === 0x45 && buf[i + 5] === 0x78 && buf[i + 6] === 0x69 && buf[i + 7] === 0x66) parseTiff(buf.subarray(i + 10, i + 2 + len), tags);
        i += 2 + len;
      }
    } else if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47) {
      let i = 8;
      while (i + 8 < buf.length) {
        const len = ((buf[i] << 24) | (buf[i + 1] << 16) | (buf[i + 2] << 8) | buf[i + 3]) >>> 0;
        const type = String.fromCharCode(buf[i + 4], buf[i + 5], buf[i + 6], buf[i + 7]);
        const data = buf.subarray(i + 8, Math.min(i + 8 + len, buf.length));
        if (type === 'tEXt' || type === 'iTXt') {
          const txt = new TextDecoder('utf-8').decode(data);
          const parts = txt.split('\u0000');
          const k = (parts[0] || '').trim(), v = parts.slice(1).join(' ').replace(/\u0000/g, ' ').trim();
          if (k && v && /copyright|author|artist|description|title|software|credit|rights/i.test(k)) tags[k] = v.slice(0, 140);
        }
        i += 12 + len;
        if (type === 'IEND') break;
      }
    }
  } catch (e) { return 'مقدرتش أقرا بيانات الصورة.'; }
  const pairs = [['Copyright', 'حقوق'], ['Artist', 'الفنان'], ['author', 'المؤلف'], ['Author', 'المؤلف'], ['ImageDescription', 'وصف'], ['description', 'وصف'], ['Software', 'برنامج'], ['Make', 'كاميرا'], ['Model', 'موديل'], ['DateTimeOriginal', 'تاريخ التصوير'], ['UserComment', 'تعليق']];
  const found = [];
  pairs.forEach(([k, label]) => { if (tags[k] && !found.some(f => f.startsWith(label))) found.push(label + ': ' + tags[k]); });
  if (found.length) return 'بيانات في الصورة: ' + found.join(' · ');
  return 'مفيش بيانات حقوق/اسم فنان جوه الصورة. (ده مش دليل إن الصورة ملكك أو مش ملكك.)';
}
const reverseLinks = url => `<a href="${url ? 'https://lens.google.com/uploadbyurl?url=' + encodeURIComponent(url) : 'https://lens.google.com/'}" target="_blank" rel="noopener">Google Lens</a> · <a href="${url ? 'https://tineye.com/search?url=' + encodeURIComponent(url) : 'https://tineye.com/'}" target="_blank" rel="noopener">TinEye</a>`;
const thumb = (u, label) => u ? `<img src="${esc(u)}" alt="${esc(label)}" style="width:56px;height:56px;border-radius:50%;object-fit:cover;border:1px solid var(--ds-hairline)">` : `<span style="display:inline-grid;place-items:center;width:56px;height:56px;border-radius:50%;border:1px dashed var(--ds-hairline);font-size:11px;text-align:center;line-height:1.1">مفيش<br>صورة</span>`;

/* ---------- render ---------- */
function render() {
  if (!st.session) {
    root.innerHTML = `<h1>لوحة المالك</h1><div class="auth"><form class="auth-form" id="f"><input name="email" type="email" placeholder="Email" dir="ltr" autocomplete="username"><input name="password" type="password" placeholder="Password" dir="ltr" autocomplete="current-password"></form><div class="auth-btns"><button class="btn" id="login">دخول</button></div>${st.msg ? `<p class="msg">${esc(st.msg)}</p>` : ''}</div>`;
    return;
  }
  const s = st.stats;
  const bySec = {}; st.cmps.forEach(c => { (bySec[c.section] = bySec[c.section] || []).push(c); });
  const statRows = st.cmps.length ? st.cmps.map(c => ({ id: c.id, label: cmpLabel(c) })) : Object.keys(NAMES).map(k => ({ id: k, label: NAMES[k] }));
  root.innerHTML = `<h1>لوحة المالك</h1><div class="auth-btns"><button class="btn ghost" id="refresh">تحديث</button><button class="btn ghost" id="logout">خروج</button></div>${st.msg ? `<p class="msg">${esc(st.msg)}</p>` : ''}${s ? `
  <div class="stats"><div class="stat"><span>المسجلين</span><b>${s.users}</b></div><div class="stat"><span>اللي صوّتوا</span><b>${s.voters}</b></div><div class="stat"><span>إجمالي الأصوات</span><b>${s.votes}</b></div></div>
  <p class="note">أصوات الزوار (من غير حساب): <b>${s.votes_guest ?? 0}</b> من ${s.guest_devices ?? 0} جهاز · أصوات الحسابات: <b>${s.votes_account ?? 0}</b></p>
  <table><thead><tr><th>المقارنة</th><th>أ</th><th>ب</th><th>الاتنين</th><th>ولا واحد</th><th>الكل</th></tr></thead><tbody>${statRows.map(r0 => { const r = s.per.find(x => x.comparison_id === r0.id) || { a: 0, b: 0, both: 0, none: 0, total: 0 }; return `<tr><td>${esc(r0.label)}</td><td>${r.a}</td><td>${r.b}</td><td>${r.both}</td><td>${r.none}</td><td>${r.total}</td></tr>`; }).join('')}</tbody></table>
  <div class="auth-btns"><button class="btn ghost" id="copyres">نسخ النتايج</button></div>
  <h2>الحسابات (${st.users.length}) - الأحدث الأول</h2>
  <table><thead><tr><th>الإيميل</th><th>الطريقة</th><th>وقت التسجيل</th><th>أصواته</th></tr></thead><tbody>${st.users.map(u => `<tr><td dir="ltr">${esc(u.email || '-')}</td><td>${esc(u.provider === 'google' ? 'جوجل' : 'إيميل')}</td><td>${esc(fmtT(u.created_at))}</td><td>${u.votes}</td></tr>`).join('')}</tbody></table>
  <h2>الأصوات حسب اليوم</h2>
  <table><thead><tr><th>اليوم</th><th>الأصوات</th><th>أصحاب الحسابات</th><th>أجهزة الزوار</th></tr></thead><tbody>${st.daily.map(d => `<tr><td>${esc(d.day)}</td><td>${d.votes}</td><td>${d.voters ?? 0}</td><td>${d.devices ?? 0}</td></tr>`).join('') || '<tr><td colspan="4">لسه مفيش</td></tr>'}</tbody></table>
  <h2>زيارات الموقع</h2>
  <p class="note">عدد فتحات الصفحة والزوار المختلفين (كل متصفح بيتحسب مرة في اليوم). مفيش أسماء ولا بيانات شخصية.</p>
  <table><thead><tr><th>اليوم</th><th>الزيارات</th><th>أجهزة مختلفة</th></tr></thead><tbody>${st.visits.map(v => `<tr><td>${esc(v.day)}</td><td>${v.visits}</td><td>${v.devices}</td></tr>`).join('') || '<tr><td colspan="3">لسه مفيش</td></tr>'}</tbody></table>

  <h2>الزيارات بالتفصيل</h2>
  <p class="note">كل فتح صفحة من ١٠ ديسمبر: أول صفحة اتفتحت، ومصدر الزيارة. الأرقام بعدّادات مش أشخاص، والتنقل جوه الموقع مش بيتسجل. مفيش IP ولا كوكيز ولا بيانات شخصية.</p>
  ${(() => {
    const now = new Date(); const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
    const today = st.views.filter(v => v.created_at >= dayStart);
    const uniqToday = new Set(today.map(v => v.visit_id)).size;
    const pages = {}; st.views.forEach(v => { const k = pageLabel(v.path); pages[k] = (pages[k] || 0) + 1; });
    const srcs = {}; st.views.forEach(v => { const k = srcOf(v.ref_host); srcs[k] = (srcs[k] || 0) + 1; });
    const top = Object.entries(pages).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const order = ['بحث جوجل', 'سوشيال (واتساب/تليجرام/إكس)', 'لينك من موقع تاني', 'مباشر أو مصدر غير معروف'];
    const srcList = order.map(k => [k, srcs[k] || 0]).filter(x => x[1] || x[0] === 'مباشر أو مصدر غير معروف');
    return `<div class="stats"><div class="stat"><span>زيارات النهاردة</span><b>${today.length}</b></div><div class="stat"><span>متصفحات النهاردة</span><b>${uniqToday}</b></div><div class="stat"><span>آخر ٧ أيام</span><b>${st.views.length}</b></div></div>
    <table><thead><tr><th>أكتر صفحات بيدخلوا منها (٧ أيام)</th><th>زيارات</th></tr></thead><tbody>${top.map(([k, n]) => `<tr><td>${esc(k)}</td><td>${n}</td></tr>`).join('') || '<tr><td colspan="2">لسه مفيش</td></tr>'}</tbody></table>
    <table><thead><tr><th>مصدر الزيارة (٧ أيام)</th><th>زيارات</th></tr></thead><tbody>${srcList.map(([k, n]) => `<tr><td>${esc(k)}</td><td>${n}</td></tr>`).join('')}</tbody></table>`;
  })()}

  <h2>رسائل الدعم (${st.fb.length})</h2>
  ${st.fb.length ? `<table><thead><tr><th>الوقت</th><th>النوع</th><th>الاختيار</th><th>الوصف</th></tr></thead><tbody>${st.fb.map(m => `<tr><td>${esc(fmtT(m.created_at))}</td><td>${m.kind === 'idea' ? 'اقتراح' : 'مشكلة'}</td><td>${esc(({ feature: 'إضافة ميزة', improve: 'تحسين', login: 'تسجيل الدخول', vote: 'التصويت', other: 'شيء آخر' })[m.category] || m.category)}</td><td>${esc(m.message || '-')}</td></tr>`).join('')}</tbody></table>` : '<p class="note">لسه مفيش رسائل.</p>'}

  <h2>الأقسام</h2>
  ${st.secs.map(sec => { const builtin = !!BUILTIN_SECS[sec.id]; return `<div class="auth" style="margin-bottom:8px"><p><b>${esc(sec.name)}</b> · ${sec.published ? '✅ ظاهر للناس' : '📝 مخفي'}</p>
    ${builtin ? '' : `<div class="auth-form"><input data-secn="${esc(sec.id)}" value="${esc(sec.name)}" placeholder="اسم القسم"><button class="btn ghost" data-secsave="${esc(sec.id)}">حفظ الاسم</button></div><div class="auth-btns"><button class="btn" data-sectog="${esc(sec.id)}" data-to="${!sec.published}">${sec.published ? 'إخفاء القسم' : 'إظهار القسم'}</button></div>`}</div>`; }).join('')}
  <div class="auth"><p><b>قسم جديد</b> (يظهر على الصفحة الرئيسية كزرار جديد جنب الأقسام)</p><div class="auth-form"><input id="ns_name" placeholder="اسم القسم (مثال: أفلام)" maxlength="30"><button class="btn" id="ns_add"${st.busy ? ' disabled' : ''}>أضف قسم</button></div></div>

  <h2>المحتوى</h2>
  ${st.secs.map(sec => { const list = bySec[sec.id] || []; return `<h3 style="margin:14px 0 6px">${esc(sec.name)}${sec.published ? '' : ' (مخفي)'}</h3>${list.length ? list.map(c => `<div class="auth" style="margin-bottom:8px"><p><b>${c.builtin ? esc(cmpLabel(c)) : ''}</b> ${c.published ? '✅ منشور' : '📝 مسودة (مش ظاهر للناس)'}</p>
    ${c.builtin ? '' : `<div class="auth-form" style="align-items:center;gap:10px">${thumb(c.a_img, c.a_name)}${thumb(c.b_img, c.b_name)}<input data-f="a_name" data-id="${esc(c.id)}" value="${esc(c.a_name || '')}" placeholder="الاسم الأحمر"><input data-f="b_name" data-id="${esc(c.id)}" value="${esc(c.b_name || '')}" placeholder="الاسم الأزرق"></div>
    <div class="auth-form"><label style="flex:1;font-size:13px">صورة أحمر<br><input type="file" data-ia="${esc(c.id)}" accept="image/jpeg,image/png,image/webp" style="width:100%"></label><label style="flex:1;font-size:13px">صورة أزرق<br><input type="file" data-ib="${esc(c.id)}" accept="image/jpeg,image/png,image/webp" style="width:100%"></label></div>
    <p class="note" data-metafor="a-${esc(c.id)}"></p><p class="note" data-metafor="b-${esc(c.id)}"></p>
    ${c.a_img || c.b_img ? `<p class="note">بحث عكسي عن الصورة (مساعد مش ضمان): ${c.a_img ? 'أحمر — ' + reverseLinks(c.a_img) + ' ' : ''}${c.b_img ? 'أزرق — ' + reverseLinks(c.b_img) : ''}</p>` : ''}
    <div class="auth-form"><input data-f="a_img_src" data-id="${esc(c.id)}" value="${esc(c.a_img_src || '')}" placeholder="لينك مصدر صورة الأحمر" dir="ltr"><input data-f="a_img_credit" data-id="${esc(c.id)}" value="${esc(c.a_img_credit || '')}" placeholder="حقوق/ترخيص صورة الأحمر"></div>
    <div class="auth-form"><input data-f="b_img_src" data-id="${esc(c.id)}" value="${esc(c.b_img_src || '')}" placeholder="لينك مصدر صورة الأزرق" dir="ltr"><input data-f="b_img_credit" data-id="${esc(c.id)}" value="${esc(c.b_img_credit || '')}" placeholder="حقوق/ترخيص صورة الأزرق"></div>
    ${(c.a_img && !(c.a_img_src || c.a_img_credit)) || (c.b_img && !(c.b_img_src || c.b_img_credit)) ? '<p class="msg">⚠️ فيه صورة من غير مصدر/حقوق. اكتبهم عشان يظهروا في صفحة حقوق الصور.</p>' : ''}`}
    <div class="auth-btns">${c.builtin ? '' : `<button class="btn ghost" data-save="${esc(c.id)}"${st.busy ? ' disabled' : ''}>حفظ المسودة</button>`}<button class="btn" data-pub="${esc(c.id)}" data-to="${!c.published}">${c.published ? 'إخفاء عن الناس' : 'نشر للناس'}</button>${c.builtin ? '' : `<button class="btn ghost" data-del="${esc(c.id)}">حذف</button>`}</div></div>`).join('') : '<p class="note">مفيش مقارنات في القسم ده لسه.</p>'}`; }).join('')}

  <div class="auth"><p><b>مقارنة جديدة</b> (تتحفظ كمسودة، وتظهر للناس لما تضغط نشر)</p>
    <div class="auth-form"><input id="n_a" placeholder="الاسم الأحمر"><input id="n_b" placeholder="الاسم الأزرق"></div>
    <div class="auth-form"><label style="flex:1;font-size:13px">صورة أحمر (اختياري)<br><input type="file" id="n_ia" accept="image/jpeg,image/png,image/webp" style="width:100%"></label><label style="flex:1;font-size:13px">صورة أزرق (اختياري)<br><input type="file" id="n_ib" accept="image/jpeg,image/png,image/webp" style="width:100%"></label></div>
    <p class="note" data-metafor="n_ia"></p><p class="note" data-metafor="n_ib"></p>
    <div class="auth-form"><input id="n_asrc" placeholder="لينك مصدر صورة الأحمر (اختياري)" dir="ltr"><input id="n_acred" placeholder="حقوق/ترخيص صورة الأحمر (اختياري)"></div>
    <div class="auth-form"><input id="n_bsrc" placeholder="لينك مصدر صورة الأزرق (اختياري)" dir="ltr"><input id="n_bcred" placeholder="حقوق/ترخيص صورة الأزرق (اختياري)"></div>
    <div class="auth-form"><select id="n_s" style="min-height:44px">${st.secs.map(x => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('')}</select><button class="btn" id="n_add"${st.busy ? ' disabled' : ''}>أضف كمسودة</button></div>
    <p class="note">الصور بتتصغّر وبتتحوّل JPG تلقائي قبل الرفع (أقصى 1000 بكسل). أقصى حجم للصورة الأصلية 8 ميجا. JPG أو PNG أو WebP بس.</p>
    <p class="note">أحسن حاجة تستخدم صور من ويكيميديا كومونز (Wikimedia Commons) أو صور انت مصوّرها، وتكتب لينك المصدر والحقوق. أي صورة ترفعها بتظهر تلقائي في صفحة «حقوق الصور» مع المصدر والحقوق اللي تكتبهم.</p>
    <p class="note">مساعد للحقوق (مش ضمان): بعد ما تختار صورة بنقرا بياناتها ونقولك لو فيها حقوق أو اسم فنان. وتقدر تفتح بحث عكسي بنفسك: ${reverseLinks('')} وترفع الصورة هناك تشوف مصدرها. مفيش أداة بتضمن الحقوق ١٠٠٪، فاكتب المصدر والحقوق دايماً.</p></div>

  <h2>إعادة التصويت</h2><div class="auth-btns"><button class="btn ghost" id="rmine">امسح أصواتي أنا</button></div>` : ''}`;
}

/* ---------- actions ---------- */
root.addEventListener('change', async e => {
  const el = e.target;
  if (!el || el.type !== 'file') return;
  st.dirty = true;
  const key = el.id || (el.dataset.ia ? 'a-' + el.dataset.ia : el.dataset.ib ? 'b-' + el.dataset.ib : '');
  const box = key ? document.querySelector(`[data-metafor="${key}"]`) : null;
  if (!box) return;
  if (!el.files || !el.files[0]) { box.textContent = ''; return; }
  const f = el.files[0];
  box.textContent = 'بقرا بيانات الصورة...';
  const info = await metaHint(f);
  box.innerHTML = `<b>${esc(f.name)}</b> · ${esc(info)}`;
});
root.addEventListener('click', async e => {
  const id = e.target.id;
  if (id === 'login') { const f = document.getElementById('f'); const { error } = await sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value }); if (error) { st.msg = 'الإيميل أو كلمة السر غلط.'; render(); } }
  if (id === 'logout') await sb.auth.signOut();
  if (id === 'refresh') load();
  if (id === 'copyres' && st.stats) {
    const s = st.stats;
    const rows = st.cmps.length ? st.cmps.map(c => ({ id: c.id, label: cmpLabel(c) })) : Object.keys(NAMES).map(k => ({ id: k, label: NAMES[k] }));
    const txt = ['المقارنة الحاسمة - النتايج', `المسجلين: ${s.users} | اللي صوّتوا: ${s.voters} | الأصوات: ${s.votes}`, ...rows.map(r0 => { const r = s.per.find(x => x.comparison_id === r0.id) || { a: 0, b: 0, both: 0, none: 0 }; return `${r0.label}: أحمر ${r.a} | أزرق ${r.b} | الاتنين ${r.both} | ولا واحد ${r.none}`; })].join('\n');
    try { await navigator.clipboard.writeText(txt); st.msg = 'اتنسخت النتايج.'; } catch (err) { st.msg = 'المتصفح منع النسخ.'; } render();
  }
  const b = e.target.closest('button');
  if (b && b.dataset.pub) { const { error } = await sb.from('comparisons').update({ published: b.dataset.to === 'true', updated_at: new Date().toISOString() }).eq('id', b.dataset.pub); st.msg = error ? 'مفيش صلاحية.' : (b.dataset.to === 'true' ? 'اتنشرت للناس.' : 'اتخبّت عن الناس.'); load(st.msg); return; }
  if (b && b.dataset.save) {
    const cid = b.dataset.save;
    const a = document.querySelector(`[data-f=a_name][data-id="${cid}"]`).value.trim(), bb = document.querySelector(`[data-f=b_name][data-id="${cid}"]`).value.trim();
    if (!a || !bb) { st.msg = 'اكتب الاسمين.'; render(); return; }
    const patch = { a_name: a, b_name: bb, updated_at: new Date().toISOString() };
    ['a_img_src', 'a_img_credit', 'b_img_src', 'b_img_credit'].forEach(k => { const el = document.querySelector(`[data-f=${k}][data-id="${cid}"]`); if (el) patch[k] = el.value.trim() || null; });
    const fa = document.querySelector(`[data-ia="${cid}"]`), fb = document.querySelector(`[data-ib="${cid}"]`);
    st.busy = true; st.msg = 'بيتحفظ...'; render();
    try {
      if (fa && fa.files && fa.files[0]) patch.a_img = await putImg(fa.files[0]);
      if (fb && fb.files && fb.files[0]) patch.b_img = await putImg(fb.files[0]);
      const { error } = await sb.from('comparisons').update(patch).eq('id', cid);
      st.busy = false; st.msg = error ? 'مفيش صلاحية.' : 'اتحفظت.';
    } catch (err) { st.busy = false; st.msg = err.message || 'حصلت مشكلة.'; }
    load(st.msg); return;
  }
  if (b && b.dataset.del && confirm('تحذف المقارنة دي؟ (أصواتها هتفضل في القاعدة)')) { const { error } = await sb.from('comparisons').delete().eq('id', b.dataset.del); st.msg = error ? 'مفيش صلاحية.' : 'اتحذفت.'; load(st.msg); return; }
  if (id === 'n_add') {
    const a = document.getElementById('n_a').value.trim(), bb = document.getElementById('n_b').value.trim();
    if (!a || !bb) { st.msg = 'اكتب الاسمين.'; render(); return; }
    const sec = document.getElementById('n_s').value;
    const ia = document.getElementById('n_ia'), ib = document.getElementById('n_ib');
    const g = k => (document.getElementById(k) || { value: '' }).value.trim();
    const aSrc = g('n_asrc'), aCred = g('n_acred'), bSrc = g('n_bsrc'), bCred = g('n_bcred');
    const hasA = !!(ia && ia.files && ia.files[0]), hasB = !!(ib && ib.files && ib.files[0]);
    const missing = (hasA && !aSrc && !aCred) || (hasB && !bSrc && !bCred);
    if (missing && !confirm('انت رافع صورة من غير لينك مصدر ولا حقوق. الصورة هتظهر في صفحة «حقوق الصور» من غير مصدر. تكمل كده؟')) { st.msg = 'اتلغى. اكتب لينك المصدر والحقوق الأول.'; render(); return; }
    const cid = 'c-' + Math.random().toString(36).slice(2, 10);
    st.busy = true; st.msg = 'بيتحفظ...'; render();
    try {
      const row = { id: cid, section: sec, pos: 100 + st.cmps.filter(c => c.section === sec).length, a_name: a, b_name: bb, builtin: false, published: false, a_img_src: aSrc || null, a_img_credit: aCred || null, b_img_src: bSrc || null, b_img_credit: bCred || null };
      if (ia && ia.files && ia.files[0]) row.a_img = await putImg(ia.files[0]);
      if (ib && ib.files && ib.files[0]) row.b_img = await putImg(ib.files[0]);
      const { error } = await sb.from('comparisons').insert(row);
      st.busy = false; st.msg = error ? 'مفيش صلاحية.' : 'اتضافت كمسودة. اضغط نشر للناس عشان تظهر.';
    } catch (err) { st.busy = false; st.msg = err.message || 'حصلت مشكلة.'; }
    load(st.msg); return;
  }
  if (id === 'ns_add') {
    const nm0 = document.getElementById('ns_name').value.trim();
    if (!nm0) { st.msg = 'اكتب اسم القسم.'; render(); return; }
    if (nm0.length > 30) { st.msg = 'اسم القسم طويل. خليه 30 حرف أو أقل.'; render(); return; }
    if (st.secs.some(x => x.name.trim() === nm0)) { st.msg = 'فيه قسم بالاسم ده بالفعل.'; render(); return; }
    const sid = 's-' + Math.random().toString(36).slice(2, 8);
    const pos = Math.max(0, ...st.secs.map(x => Number(x.pos) || 0)) + 10;
    st.busy = true; st.msg = 'بيتضاف...'; render();
    const { error } = await sb.from('sections').insert({ id: sid, name: nm0, pos, published: true });
    st.busy = false; st.msg = error ? 'مفيش صلاحية.' : `اتضاف قسم "${nm0}". ظهر على الصفحة الرئيسية.`;
    load(st.msg); return;
  }
  if (b && b.dataset.secsave) {
    const sid = b.dataset.secsave;
    const nm0 = document.querySelector(`[data-secn="${sid}"]`).value.trim();
    if (!nm0) { st.msg = 'اكتب اسم القسم.'; render(); return; }
    const { error } = await sb.from('sections').update({ name: nm0 }).eq('id', sid);
    st.msg = error ? 'مفيش صلاحية.' : 'اتغير اسم القسم.'; load(st.msg); return;
  }
  if (b && b.dataset.sectog) {
    const sid = b.dataset.sectog;
    const { error } = await sb.from('sections').update({ published: b.dataset.to === 'true' }).eq('id', sid);
    st.msg = error ? 'مفيش صلاحية.' : (b.dataset.to === 'true' ? 'القسم ظهر للناس.' : 'القسم اتخبّى.'); load(st.msg); return;
  }
  if (id === 'rmine' && confirm('تمسح أصواتك إنت بس؟')) { const { error } = await sb.rpc('admin_reset_mine'); st.msg = error ? 'مفيش صلاحية.' : 'اتمسحت أصواتك.'; load(st.msg); }
});
sb.auth.onAuthStateChange((ev, session) => { st.session = session; setTimeout(() => { if (session) load(); else { st.stats = null; render(); } }, 0); });
render();

// live stats: refresh every 4s while visible and not typing / not picking files
setInterval(async () => {
  if (document.hidden || !st.session || !st.stats || st.dirty || st.busy) return;
  const a = document.activeElement; if (a && /INPUT|SELECT|TEXTAREA/.test(a.tagName)) return;
  const { data, error } = await sb.rpc('admin_stats');
  if (!error && JSON.stringify(data) !== JSON.stringify(st.stats)) { st.stats = data; await loadExtra(); render(); }
}, 4000);
