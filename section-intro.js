const INTRO = {
  football: 'مقارنات كورة بين نجوم وأندية، من ميسي ورونالدو للكلاسيكو وقمة الأهلي والزمالك. اختار وصوّت وشوف الأغلبية اختارت مين.',
  games: 'ألعاب الموبايل والكونسول والكمبيوتر: ببجي وفري فاير، فيفا وبيس، وGTA. صوّت للعبة اللي تفضّلها.',
  food: 'أكل وشرب: برجر ولا بيتزا، كنافة ولا بسبوسة، قهوة ولا شاي. مقارنات بسيطة بتقسم الناس.',
  devices: 'أجهزة: بلايستيشن وإكس بوكس، كمبيوتر ولابتوب، آيفون وأندرويد. قارن وصوّت.',
  anime: 'أنمي: دراغون بول وناروتو، والمقارنات بتزيد مع الوقت.',
  music: 'موسيقى: عمرو دياب وتامر حسني، راب ومهرجانات، وكابونجا والمرشدي.',
  school: 'مدرسة وحياة: علمي ولا أدبي، ثانوي عام ولا بكالوريا، صناعي ولا تجاري.',
  misc: 'عشوائيات: الصيف والشتا، قعدة البيت والخروجة.'
};
function applyIntro() {
  const app = document.getElementById('app');
  if (!app) return;
  const m = location.hash.replace(/^#/, '').match(/^\/s\/([^/]+)$/);
  if (!m) return;
  const id = decodeURIComponent(m[1]);
  const txt = INTRO[id];
  if (!txt) return;
  if (app.querySelector('.sec-intro')) return;
  const h1 = app.querySelector('h1');
  if (!h1) return;
  const p = document.createElement('p');
  p.className = 'intro sec-intro';
  p.textContent = txt;
  h1.insertAdjacentElement('afterend', p);
}
const appEl = document.getElementById('app');
if (appEl) new MutationObserver(applyIntro).observe(appEl, { childList: true, subtree: false });
window.addEventListener('hashchange', () => setTimeout(applyIntro, 0));
applyIntro();
