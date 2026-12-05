import { S } from './i18n.js';
const L = ["ar","en","es","ja","hi","zh","ko","fr","de","pt","ru"];
const d = (...v) => { const o = {}; L.forEach((k, i) => { o[k] = v[i] != null ? v[i] : v[1]; }); return o; };
Object.assign(S, {
  numTitle: d("بالأرقام", "By the numbers", "Por los números", "数字で見る", "आँकड़ों में", "数据对比", "숫자로 보기", "En chiffres", "In Zahlen", "Em números", "В цифрах"),
  numSub: d("أرقام البطولات، مش رأي", "Trophy counts, not opinions", "Cifras de títulos, no opiniones", "タイトル数であり、意見ではありません", "खिताबों की गिनती, राय नहीं", "奖杯数量，不是观点", "우승 횟수일 뿐, 의견이 아닙니다", "Nombre de titres, pas des avis", "Titelzahlen, keine Meinungen", "Número de títulos, não opiniões", "Количество титулов, а не мнения"),
  rBallon: d("الكرة الذهبية", "Ballon d'Or", "Balón de Oro", "バロンドール", "बैलन डी'ओर", "金球奖", "발롱도르", "Ballons d'Or", "Ballon d'Or", "Bolas de Ouro", "Золотой мяч"),
  rUcl: d("دوري أبطال أوروبا", "Champions League", "Champions League", "チャンピオンズリーグ", "चैंपियंस लीग", "欧冠", "챔피언스리그", "Ligue des champions", "Champions League", "Liga dos Campeões", "Лига чемпионов"),
  rWc: d("كأس العالم", "World Cup", "Copa del Mundo", "ワールドカップ", "विश्व कप", "世界杯", "월드컵", "Coupe du monde", "Weltmeisterschaft", "Copa do Mundo", "Чемпионат мира"),
  rTrophies: d("البطولات الكبيرة", "Senior trophies", "Títulos con absolutos", "シニアのタイトル", "सीनियर ट्रॉफियाँ", "成年组奖杯", "시니어 트로피", "Trophées seniors", "Titel (Senioren)", "Títulos seniores", "Трофеи среди взрослых"),
  rLiga: d("الدوري الإسباني", "La Liga", "La Liga", "ラ・リーガ", "ला लीगा", "西甲", "라리가", "La Liga", "La Liga", "La Liga", "Ла Лига"),
  rCopa: d("كأس الملك", "Copa del Rey", "Copa del Rey", "国王杯", "कोपा डेल रे", "国王杯", "코파 델 레이", "Coupe du Roi", "Copa del Rey", "Copa del Rey", "Кубок Испании"),
  rCwc: d("كأس العالم للأندية", "Club World Cup", "Mundial de Clubes", "クラブワールドカップ", "क्लब विश्व कप", "世俱杯", "클럽 월드컵", "Coupe du monde des clubs", "Klub-Weltmeisterschaft", "Mundial de Clubes", "Клубный чемпионат мира"),
  rConf: d("كأس الكونفدرالية", "CAF Confederation Cup", "Copa Confederación de la CAF", "CAFコンフェデレーションカップ", "CAF कॉन्फेडरेशन कप", "非洲联合会杯", "CAF 컨페더레이션컵", "Coupe de la Confédération CAF", "CAF Confederation Cup", "Taça das Confederações da CAF", "Кубок Конфедерации КАФ"),
  rUsc: d("السوبر الأوروبي", "UEFA Super Cup", "Supercopa de Europa", "UEFAスーパーカップ", "यूएफा सुपर कप", "欧洲超级杯", "UEFA 슈퍼컵", "Supercoupe de l'UEFA", "UEFA-Supercup", "Supertaça Europeia", "Суперкубок УЕФА"),
  rLeague: d("الدوري المصري", "Egyptian league", "Liga egipcia", "エジプトリーグ", "मिस्र लीग", "埃及联赛", "이집트 리그", "Championnat d'Égypte", "Ägyptische Liga", "Liga egípcia", "Чемпионат Египта"),
  rCaf: d("دوري أبطال أفريقيا", "CAF Champions League", "Liga de Campeones de la CAF", "CAFチャンピオンズリーグ", "CAF चैंपियंस लीग", "非洲冠军联赛", "CAF 챔피언스리그", "Ligue des champions CAF", "CAF Champions League", "Liga dos Campeões da CAF", "Лига чемпионов КАФ"),
  rEgCup: d("كأس مصر", "Egypt Cup", "Copa de Egipto", "エジプトカップ", "मिस्र कप", "埃及杯", "이집트 컵", "Coupe d'Égypte", "Ägyptischer Pokal", "Taça do Egito", "Кубок Египта"),
  rCafSuper: d("السوبر الأفريقي", "CAF Super Cup", "Supercopa de la CAF", "CAFスーパーカップ", "CAF सुपर कप", "非洲超级杯", "CAF 슈퍼컵", "Supercoupe de la CAF", "CAF-Supercup", "Supertaça da CAF", "Суперкубок КАФ"),
  numPeople: d("الناس: {name} {pct}%", "People: {name} {pct}%", "Gente: {name} {pct}%", "投票: {name} {pct}%", "लोग: {name} {pct}%", "投票: {name} {pct}%", "투표: {name} {pct}%", "Votes: {name} {pct}%", "Stimmen: {name} {pct}%", "Votos: {name} {pct}%", "Голоса: {name} {pct}%"),
  numNums: d("الأرقام: {name} {w} من {n}", "Numbers: {name} {w} of {n}", "Cifras: {name} {w} de {n}", "数字: {name} {n}項目中{w}", "आँकड़े: {name} {n} में से {w}", "数据: {name} {n}项中占{w}项", "숫자: {name} {n}개 중 {w}개", "Chiffres : {name} {w} sur {n}", "Zahlen: {name} {w} von {n}", "Números: {name} {w} de {n}", "Цифры: {name} {w} из {n}"),
  numTie: d("الأرقام: تعادل", "Numbers: a tie", "Cifras: empate", "数字: 引き分け", "आँकड़े: बराबरी", "数据: 平局", "숫자: 무승부", "Chiffres : égalité", "Zahlen: Unentschieden", "Números: empate", "Цифры: ничья"),
  numSrc: d("أرقام البطولات: صفحات اللاعبين والأندية على ويكيبيديا، آخر تحديث ديسمبر 2026.", "Trophy numbers: Wikipedia player and club pages, last updated December 2026.", "Cifras de títulos: páginas de Wikipedia de jugadores y clubes, actualizado en diciembre de 2026.", "タイトル数: Wikipediaの選手・クラブのページ、2026年12月更新。", "खिताबों की संख्या: खिलाड़ियों और क्लबों के विकिपीडिया पेज, दिसंबर 2026 में अपडेट।", "奖杯数据：维基百科球员和俱乐部页面，2026年12月更新。", "우승 횟수: 위키백과 선수·클럽 문서, 2026년 12월 업데이트.", "Nombre de titres : pages Wikipédia des joueurs et clubs, mis à jour en décembre 2026.", "Titelzahlen: Wikipedia-Seiten zu Spielern und Vereinen, Stand Dezember 2026.", "Número de títulos: páginas da Wikipédia de jogadores e clubes, atualizado em dezembro de 2026.", "Количество титулов: страницы игроков и клубов в Википедии, обновлено в декабре 2026."),
});
export const NUMS = {
  'messi-ronaldo': [['rBallon', 8, 5], ['rUcl', 4, 5], ['rWc', 1, 0], ['rCwc', 3, 4]],
  'real-barca': [['rLiga', 36, 29], ['rCopa', 20, 32], ['rUcl', 15, 5], ['rCwc', 5, 3]],
  'ahly-zamalek': [['rLeague', 45, 15], ['rEgCup', 39, 29], ['rCaf', 12, 5], ['rConf', 1, 2], ['rCafSuper', 8, 5]],
};
