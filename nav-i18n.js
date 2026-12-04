import { S } from './i18n.js';
// order: ar, en, es, ja, hi, zh, ko, fr, de, pt, ru ; missing entries fall back to English
const L = ['ar', 'en', 'es', 'ja', 'hi', 'zh', 'ko', 'fr', 'de', 'pt', 'ru'];
const d = (...v) => { const o = {}; L.forEach((k, i) => { o[k] = v[i] != null ? v[i] : v[1]; }); return o; };
Object.assign(S, {
  navHome: d('الرئيسية', 'Home', 'Inicio', 'ホーム', 'होम', '首页', '홈', 'Accueil', 'Start', 'Início', 'Главная'),
  navSections: d('الأقسام', 'Sections', 'Secciones', 'セクション', 'सेक्शन', '板块', '섹션', 'Sections', 'Bereiche', 'Secções', 'Разделы'),
  navResults: d('نتائجي', 'My results', 'Mis resultados', 'マイ結果', 'मेरे नतीजे', '我的结果', '내 결과', 'Mes résultats', 'Meine Ergebnisse', 'Meus resultados', 'Мои результаты'),
  navAccount: d('حسابي', 'Account', 'Cuenta', 'アカウント', 'खाता', '账号', '계정', 'Compte', 'Konto', 'Conta', 'Аккаунт'),
  mainNav: d('التنقل الرئيسي', 'Main navigation', 'Navegación principal', 'メインナビ', 'मुख्य नेविगेशन', '主导航', '주 메뉴', 'Navigation principale', 'Hauptnavigation', 'Navegação principal', 'Главное меню'),
  votesN: d('{n} صوت', '{n} votes', '{n} votos', '{n}票', '{n} वोट', '{n} 票', '{n}표', '{n} votes', '{n} Stimmen', '{n} votos', '{n} голосов'),
  cmpsN: d('مقارنات: {n}', 'Comparisons: {n}', 'Comparaciones: {n}', '{n}件の比較', '{n} तुलनाएँ', '{n} 组对比', '비교 {n}개', 'Comparaisons : {n}', 'Vergleiche: {n}', 'Comparações: {n}', 'Сравнений: {n}'),
  votedBadge: d('صوّتت ✓', 'Voted ✓', 'Votado ✓', '投票済み ✓', 'वोट दिया ✓', '已投票 ✓', '투표함 ✓', 'Voté ✓', 'Abgestimmt ✓', 'Votou ✓', 'Вы голосовали ✓'),
  sectionsTitle: d('الأقسام', 'Sections', 'Secciones', 'セクション', 'सेक्शन', '板块', '섹션', 'Sections', 'Bereiche', 'Secções', 'Разделы'),
  sectionsIntro: d('اختار قسم وصوّت في مقارناته.', 'Pick a section and vote in its comparisons.'),
  back: d('رجوع', 'Back', 'Volver', '戻る', 'वापस', '返回', '뒤로', 'Retour', 'Zurück', 'Voltar', 'Назад'),
  myTitle: d('نتائجي', 'My results', 'Mis resultados', 'マイ結果', 'मेरे नतीजे', '我的结果', '내 결과', 'Mes résultats', 'Meine Ergebnisse', 'Meus resultados', 'Мои результаты'),
  myEmpty: d('لسه ما صوّتّش في أي مقارنة. روح للأقسام وصوّت، وهتلاقي نتايجك هنا.', 'You have not voted yet. Go to Sections and vote, and your results will show up here.'),
  myGoto: d('روح للأقسام', 'Go to Sections', 'Ir a Secciones', 'セクションへ', 'सेक्शन देखें', '去板块', '섹션으로', 'Aller aux sections', 'Zu den Bereichen', 'Ir para Secções', 'К разделам'),
  yourChoice: d('اختيارك: {label}', 'Your choice: {label}', 'Tu elección: {label}', 'あなたの選択：{label}', 'आपका चुनाव: {label}', '你的选择：{label}', '내 선택: {label}', 'Votre choix : {label}', 'Deine Wahl: {label}', 'A sua escolha: {label}', 'Ваш выбор: {label}'),
  accountTitle: d('حسابي', 'Account', 'Cuenta', 'アカウント', 'खाता', '账号', '계정', 'Compte', 'Konto', 'Conta', 'Аккаунт'),
  guestHint: d('بتصوّت كزائر. سجّل دخول بجوجل من «حسابي» عشان النتيجة تكون أدق.', 'You are voting as a guest. Sign in with Google from “Account” for more accurate results.'),
  termsLink: d('الشروط والخصوصية', 'Terms and Privacy', 'Términos y privacidad', '利用規約とプライバシー', 'शर्तें और गोपनीयता', '条款与隐私', '약관 및 개인정보', 'Conditions et confidentialité', 'Nutzungsbedingungen und Datenschutz', 'Termos e privacidade', 'Условия и конфиденциальность'),
  openVote: d('صوّت', 'Vote', 'Votar', '投票する', 'वोट करें', '去投票', '투표하기', 'Voter', 'Abstimmen', 'Votar', 'Голосовать'),
  homeAll: d('كل المقارنات', 'All comparisons', 'Todas las comparaciones', 'すべての比較', 'सभी तुलनाएँ', '全部对比', '모든 비교', 'Toutes les comparaisons', 'Alle Vergleiche', 'Todas as comparações', 'Все сравнения'),
  noneInSection: d('مفيش مقارنات في القسم ده لسه.', 'No comparisons in this section yet.'),
});
