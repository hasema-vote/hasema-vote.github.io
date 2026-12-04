export const LANGS = ['ar', 'en', 'es', 'ja', 'hi', 'zh', 'ko', 'fr', 'de', 'pt', 'ru'];
export const NATIVE = { ar: 'العربية', en: 'English', es: 'Español', ja: '日本語', hi: 'हिन्दी', zh: '简体中文', ko: '한국어', fr: 'Français', de: 'Deutsch', pt: 'Português', ru: 'Русский' };
export const FLAG = { ar: '🇪🇬', en: '🇬🇧', es: '🇪🇸', ja: '🇯🇵', hi: '🇮🇳', zh: '🇨🇳', ko: '🇰🇷', fr: '🇫🇷', de: '🇩🇪', pt: '🇵🇹', ru: '🇷🇺' };
export const RTL = ['ar'];

export function detect() {
    const list = (typeof navigator !== 'undefined' && (navigator.languages?.length ? [...navigator.languages] : [navigator.language])) || [];
    for (const tag of list) {
        const p = (tag || '').toLowerCase().split('-')[0];
        if (LANGS.includes(p)) return p;
    }
    return 'en';
}

const d = (ar, en, es, ja, hi, zh, ko, fr, de, pt, ru) => ({ ar, en, es, ja, hi, zh, ko, fr, de, pt, ru });

export const S = {
    title: d('المقارنة الحاسمة', 'The Decisive Comparison', 'La comparación decisiva', '決定的な比較', 'निर्णायक तुलना', '决定性对比', '결정적인 비교', 'La comparaison décisive', 'Der entscheidende Vergleich', 'A comparação decisiva', 'Решающее сравнение'),
    intro: d('اختار مرة واحدة في كل مقارنة. بعد ما تضغط «متأكد» الاختيار يتثبّت ومش بيتغيّر.',
        'Choose once in each comparison. After you press “Confirm”, your choice is locked and can’t be changed.',
        'Elige una sola vez en cada comparación. Después de pulsar «Confirmar», tu elección queda fijada y no se puede cambiar.',
        '各比較で選べるのは一度だけです。「確定」を押すと選択は固定され、変更できません。',
        'हर तुलना में एक ही बार चुनें। “पक्का” दबाने के बाद आपका चुनाव लॉक हो जाता है और बदला नहीं जा सकता।',
        '每组对比只能选择一次。点击“确认”后，你的选择将被锁定，无法更改。',
        '각 비교에서 한 번만 선택할 수 있습니다. “확정”을 누르면 선택이 고정되어 바꿀 수 없습니다.',
        'Choisissez une seule fois dans chaque comparaison. Une fois que vous appuyez sur « Confirmer », votre choix est verrouillé et ne peut plus être modifié.',
        'Wähle in jedem Vergleich nur einmal. Nach dem Tippen auf „Bestätigen“ ist deine Wahl gesperrt und kann nicht mehr geändert werden.',
        'Escolha uma única vez em cada comparação. Depois de tocar em “Confirmar”, a sua escolha fica bloqueada e não pode ser alterada.',
        'В каждом сравнении можно выбрать только один раз. После нажатия «Подтвердить» выбор фиксируется и его нельзя изменить.'),
    football: d('عالم الكورة', 'Football World', 'Mundo del fútbol', 'サッカーの世界', 'फुटबॉल की दुनिया', '足球世界', '축구 세계', 'Monde du football', 'Fußballwelt', 'Mundo do futebol', 'Мир футбола'),
    games: d('الألعاب', 'Games', 'Juegos', 'ゲーム', 'गेम्स', '游戏', '게임', 'Jeux', 'Spiele', 'Jogos', 'Игры'),
    food: d('الأكل', 'Food', 'Comida', '食べ物', 'खाना', '美食', '음식', 'Nourriture', 'Essen', 'Comida', 'Еда'),
    sections: d('الأقسام', 'Sections', 'Secciones', 'セクション', 'सेक्शन', '板块', '섹션', 'Sections', 'Bereiche', 'Secções', 'Разделы'),
    themeAria: d('المظهر', 'Theme', 'Tema', 'テーマ', 'थीम', '主题', '테마', 'Thème', 'Design', 'Tema', 'Тема'),
    system: d('تلقائي', 'Auto', 'Automático', '自動', 'ऑटो', '自动', '자동', 'Auto', 'Automatisch', 'Automático', 'Авто'),
    light: d('فاتح', 'Light', 'Claro', 'ライト', 'लाइट', '浅色', '라이트', 'Clair', 'Hell', 'Claro', 'Светлая'),
    dark: d('غامق', 'Dark', 'Oscuro', 'ダーク', 'डार्क', '深色', '다크', 'Sombre', 'Dunkel', 'Escuro', 'Тёмная'),
    language: d('اللغة', 'Language', 'Idioma', '言語', 'भाषा', '语言', '언어', 'Langue', 'Sprache', 'Idioma', 'Язык'),
    pick: d('اختار {name}', 'Choose {name}', 'Elegir {name}', '{name}を選ぶ', '{name} चुनें', '选择{name}', '{name} 선택', 'Choisir {name}', '{name} wählen', 'Escolher {name}', 'Выбрать: {name}'),
    both: d('الاتنين', 'Both', 'Los dos', '両方', 'दोनों', '两个都喜欢', '둘 다', 'Les deux', 'Beide', 'Os dois', 'Оба'),
    neither: d('ولا واحد', 'Neither', 'Ninguno', 'どちらでもない', 'कोई नहीं', '都不喜欢', '둘 다 아님', 'Aucun', 'Keiner', 'Nenhum', 'Никто'),
    confirm: d('متأكد', 'Confirm', 'Confirmar', '確定', 'पक्का', '确认', '확정', 'Confirmer', 'Bestätigen', 'Confirmar', 'Подтвердить'),
    tick: d('اخترت', 'Selected', 'Seleccionado', '選択中', 'चुना गया', '已选', '선택됨', 'Choisi', 'Gewählt', 'Selecionado', 'Выбрано'),
    locked: d('تم تثبيت اختيارك: {label}. ما ينفعش تغيّره.', 'Your choice is locked: {label}. It can’t be changed.', 'Tu elección está fijada: {label}. No se puede cambiar.', '選択が確定しました：{label}。変更できません。', 'आपका चुनाव लॉक हो गया: {label}। इसे बदला नहीं जा सकता।', '你的选择已锁定：{label}。无法更改。', '선택이 고정되었습니다: {label}. 바꿀 수 없습니다.', 'Votre choix est verrouillé : {label}. Il ne peut pas être modifié.', 'Deine Wahl ist gesperrt: {label}. Sie kann nicht geändert werden.', 'A sua escolha está bloqueada: {label}. Não pode ser alterada.', 'Ваш выбор зафиксирован: {label}. Изменить его нельзя.'),
    errCap: d('الحد اليومي للتصويت من الشبكة دي وصل. جرّب تاني بكرة.', 'Daily vote limit from this network reached. Try again tomorrow.', 'Daily vote limit from this network reached. Try again tomorrow.', 'Daily vote limit from this network reached. Try again tomorrow.', 'Daily vote limit from this network reached. Try again tomorrow.', 'Daily vote limit from this network reached. Try again tomorrow.', 'Daily vote limit from this network reached. Try again tomorrow.', 'Daily vote limit from this network reached. Try again tomorrow.', 'Daily vote limit from this network reached. Try again tomorrow.', 'Daily vote limit from this network reached. Try again tomorrow.', 'Daily vote limit from this network reached. Try again tomorrow.'),
    guestNote: d('الإيميل بيتستخدم للتصويت بس. مش بنشاركه مع حد، ومفيش أي رسايل بتتبعت.', 'Your email is used for voting only. It is never shared, and we never send you messages.', 'Your email is used for voting only. It is never shared, and we never send you messages.', 'Your email is used for voting only. It is never shared, and we never send you messages.', 'Your email is used for voting only. It is never shared, and we never send you messages.', 'Your email is used for voting only. It is never shared, and we never send you messages.', 'Your email is used for voting only. It is never shared, and we never send you messages.', 'Your email is used for voting only. It is never shared, and we never send you messages.', 'Your email is used for voting only. It is never shared, and we never send you messages.', 'Your email is used for voting only. It is never shared, and we never send you messages.', 'Your email is used for voting only. It is never shared, and we never send you messages.'),
    guestIntro: d('مش لازم تسجل. تقدر تصوّت من غير حساب، صوت واحد لكل مقارنة على الجهاز ده.', 'No account needed. You can vote as a guest: one vote per comparison on this device.', 'No account needed. You can vote as a guest: one vote per comparison on this device.', 'No account needed. You can vote as a guest: one vote per comparison on this device.', 'No account needed. You can vote as a guest: one vote per comparison on this device.', 'No account needed. You can vote as a guest: one vote per comparison on this device.', 'No account needed. You can vote as a guest: one vote per comparison on this device.', 'No account needed. You can vote as a guest: one vote per comparison on this device.', 'No account needed. You can vote as a guest: one vote per comparison on this device.', 'No account needed. You can vote as a guest: one vote per comparison on this device.', 'No account needed. You can vote as a guest: one vote per comparison on this device.'),
    lockedDevice: d('تم التصويت بهذا الجهاز: {label}. ما ينفعش تغيّره من نفس الجهاز.', 'Voted on this device: {label}. It can’t be changed from this device.', 'Voted on this device: {label}. It can’t be changed from this device.', 'Voted on this device: {label}. It can’t be changed from this device.', 'Voted on this device: {label}. It can’t be changed from this device.', 'Voted on this device: {label}. It can’t be changed from this device.', 'Voted on this device: {label}. It can’t be changed from this device.', 'Voted on this device: {label}. It can’t be changed from this device.', 'Voted on this device: {label}. It can’t be changed from this device.', 'Voted on this device: {label}. It can’t be changed from this device.', 'Voted on this device: {label}. It can’t be changed from this device.'),
    deviceNote: d('نتيجة هذا الجهاز فقط. المجموع من كل الزوار يظهر مع ربط الحسابات.', 'Result for this device only. Totals from all visitors will appear once accounts are connected.', 'Resultado solo de este dispositivo. Los totales de todos los visitantes aparecerán cuando se conecten las cuentas.', 'この端末だけの結果です。全訪問者の合計は、アカウント連携後に表示されます。', 'यह नतीजा सिर्फ़ इस डिवाइस का है। सभी विज़िटरों का कुल योग अकाउंट जुड़ने के बाद दिखेगा।', '仅为本设备的结果。接入账号后将显示所有访客的合计。', '이 기기의 결과만 표시됩니다. 계정이 연결되면 모든 방문자의 합계가 표시됩니다.', 'Résultat de cet appareil uniquement. Les totaux de tous les visiteurs apparaîtront une fois les comptes connectés.', 'Nur das Ergebnis dieses Geräts. Die Summen aller Besucher erscheinen, sobald Konten verbunden sind.', 'Resultado apenas deste dispositivo. Os totais de todos os visitantes aparecerão quando as contas forem ligadas.', 'Результат только для этого устройства. Общие итоги всех посетителей появятся после подключения аккаунтов.'),
    reset: d('إعادة تصويتي', 'Reset my votes', 'Restablecer mis votos', '自分の投票をリセット', 'मेरे वोट रीसेट करें', '重置我的投票', '내 투표 초기화', 'Réinitialiser mes votes', 'Meine Stimmen zurücksetzen', 'Repor os meus votos', 'Сбросить мои голоса'),
    resetAsk: d('تمسح كل اختياراتك على هذا الجهاز؟', 'Clear all your choices on this device?', '¿Borrar todas tus elecciones en este dispositivo?', 'この端末のすべての選択を消去しますか？', 'इस डिवाइस पर आपके सभी चुनाव मिटा दें?', '清除此设备上你的所有选择？', '이 기기의 모든 선택을 지울까요?', 'Effacer tous vos choix sur cet appareil ?', 'Alle deine Auswahlen auf diesem Gerät löschen?', 'Apagar todas as suas escolhas neste dispositivo?', 'Удалить все ваши выборы на этом устройстве?'),
    resetYes: d('أيوه، امسح', 'Yes, clear', 'Sí, borrar', 'はい、消去', 'हाँ, मिटाएँ', '是，清除', '예, 지우기', 'Oui, effacer', 'Ja, löschen', 'Sim, apagar', 'Да, удалить'),
    resetNo: d('لا', 'No', 'No', 'いいえ', 'नहीं', '否', '아니요', 'Non', 'Nein', 'Não', 'Нет'),
    closing: d('نسخة تجريبية. {n} مقارنات في {m} أقسام.', 'Prototype. {n} comparisons in {m} sections.', 'Versión de prueba. {n} comparaciones en {m} secciones.', '試作版。{m}つのセクションに{n}件の比較。', 'प्रोटोटाइप। {m} सेक्शन में {n} तुलनाएँ।', '试用版。{m}个板块，共{n}组对比。', '시험 버전. {m}개 섹션, 비교 {n}개.', 'Version d’essai. {n} comparaisons dans {m} sections.', 'Testversion. {n} Vergleiche in {m} Bereichen.', 'Versão de teste. {n} comparações em {m} secções.', 'Пробная версия. Сравнений: {n}, разделов: {m}.'),
    marks: d('الشعارات ملك أصحابها وبتظهر هنا للتعريف بس:', 'Logos and crests belong to their owners and are shown only to identify them:', 'Los escudos y logotipos pertenecen a sus propietarios y se muestran solo para identificarlos:', 'ロゴとエンブレムは各権利者のものであり、識別のためだけに表示しています：', 'लोगो और क्रेस्ट उनके मालिकों के हैं और केवल पहचान के लिए दिखाए गए हैं:', '徽章和标志归其所有者所有，仅用于识别：', '로고와 엠블럼은 각 소유자의 것이며 식별 목적으로만 표시됩니다:', 'Les logos et écussons appartiennent à leurs propriétaires et ne servent qu\'à les identifier :', 'Logos und Wappen gehören ihren Inhabern und dienen hier nur zur Identifikation:', 'Logotipos e escudos pertencem aos seus proprietários e são mostrados apenas para identificação:', 'Логотипы и эмблемы принадлежат их владельцам и показаны только для идентификации:'),
    credTitle: d('حقوق الصور', 'Photo credits', 'Créditos de las fotos', '写真のクレジット', 'फ़ोटो क्रेडिट', '照片署名', '사진 출처', 'Crédits photo', 'Bildnachweise', 'Créditos das fotos', 'Авторы фото'),
    credBy: d('المصوّر', 'Photo', 'Foto', '撮影', 'फ़ोटो', '摄影', '사진', 'Photo', 'Foto', 'Foto', 'Фото'),
    credLic: d('الترخيص', 'Licence', 'Licencia', 'ライセンス', 'लाइसेंस', '许可', '라이선스', 'Licence', 'Lizenz', 'Licença', 'Лицензия'),
    credSrc: d('المصدر', 'Source', 'Fuente', '出典', 'स्रोत', '来源', '출처', 'Source', 'Quelle', 'Fonte', 'Источник'),
    credChg: d('التعديلات', 'Changes', 'Cambios', '変更', 'बदलाव', '修改', '변경 사항', 'Modifications', 'Änderungen', 'Alterações', 'Изменения'),
    credChg1: d('اتقصّت لشكل دائري', 'Cropped to a circle', 'Recortada en círculo', '円形に切り抜き', 'गोल आकार में काटी गई', '裁成圆形', '원형으로 자름', 'Recadrée en cercle', 'Rund zugeschnitten', 'Cortada em círculo', 'Обрезано по кругу'),
    credChg2: d('اتصغّرت واتقصّت لشكل دائري', 'Resized and cropped to a circle', 'Redimensionada y recortada en círculo', 'サイズ変更と円形の切り抜き', 'आकार बदला और गोल आकार में काटी गई', '已缩小并裁成圆形', '크기를 줄이고 원형으로 자름', 'Redimensionnée et recadrée en cercle', 'Verkleinert und rund zugeschnitten', 'Redimensionada e cortada em círculo', 'Уменьшено и обрезано по кругу'),
    creditM: d('صورة ميسي:', 'Messi photo:', 'Foto de Messi:', 'メッシの写真：', 'मेसी की फ़ोटो:', '梅西照片：', '메시 사진:', 'Photo de Messi :', 'Foto von Messi:', 'Foto de Messi:', 'Фото Месси:'),
    creditR: d('صورة رونالدو:', 'Ronaldo photo:', 'Foto de Ronaldo:', 'ロナウドの写真：', 'रोनाल्डो की फ़ोटो:', '罗纳尔多照片：', '호날두 사진:', 'Photo de Ronaldo :', 'Foto von Ronaldo:', 'Foto de Ronaldo:', 'Фото Роналду:'),
    creditN: d('الصورة اتقصّت لشكل دائري. المصدر: ويكيميديا كومنز.', 'Cropped to a circle. Source: Wikimedia Commons.', 'Recortada en círculo. Fuente: Wikimedia Commons.', '円形に切り抜き。出典：ウィキメディア・コモンズ。', 'गोल आकार में काटी गई। स्रोत: विकिमीडिया कॉमन्स।', '已裁成圆形。来源：维基共享资源。', '원형으로 잘랐습니다. 출처: 위키미디어 공용.', 'Recadrée en cercle. Source : Wikimedia Commons.', 'Rund zugeschnitten. Quelle: Wikimedia Commons.', 'Cortada em círculo. Fonte: Wikimedia Commons.', 'Обрезано по кругу. Источник: Викисклад.'),
};

export const NAMES = {
    messi: d('ليو ميسي', 'Lionel Messi', 'Lionel Messi', 'リオネル・メッシ', 'लियोनेल मेसी', '莱昂内尔·梅西', '리오넬 메시', 'Lionel Messi', 'Lionel Messi', 'Lionel Messi', 'Лионель Месси'),
    ronaldo: d('كريستيانو رونالدو', 'Cristiano Ronaldo', 'Cristiano Ronaldo', 'クリスティアーノ・ロナウド', 'क्रिस्टियानो रोनाल्डो', '克里斯蒂亚诺·罗纳尔多', '크리스티아누 호날두', 'Cristiano Ronaldo', 'Cristiano Ronaldo', 'Cristiano Ronaldo', 'Криштиану Роналду'),
    argentina: d('الأرجنتين', 'Argentina', 'Argentina', 'アルゼンチン', 'अर्जेंटीना', '阿根廷', '아르헨티나', 'Argentine', 'Argentinien', 'Argentina', 'Аргентина'),
    portugal: d('البرتغال', 'Portugal', 'Portugal', 'ポルトガル', 'पुर्तगाल', '葡萄牙', '포르투갈', 'Portugal', 'Portugal', 'Portugal', 'Португалия'),
    spain: d('إسبانيا', 'Spain', 'España', 'スペイン', 'स्पेन', '西班牙', '스페인', 'Espagne', 'Spanien', 'Espanha', 'Испания'),
    egypt: d('مصر', 'Egypt', 'Egipto', 'エジプト', 'मिस्र', '埃及', '이집트', 'Égypte', 'Ägypten', 'Egito', 'Египет'),
    real: d('ريال مدريد', 'Real Madrid', 'Real Madrid', 'レアル・マドリード', 'रियल मैड्रिड', '皇家马德里', '레알 마드리드', 'Real Madrid', 'Real Madrid', 'Real Madrid', 'Реал Мадрид'),
    barca: d('برشلونة', 'Barcelona', 'Barcelona', 'バルセロナ', 'बार्सिलोना', '巴塞罗那', '바르셀로나', 'FC Barcelone', 'FC Barcelona', 'Barcelona', 'Барселона'),
    ahly: d('الأهلي المصري', 'Al Ahly (Egypt)', 'Al Ahly (Egipto)', 'アル・アハリ（エジプト）', 'अल अहली (मिस्र)', '阿赫利（埃及）', '알 아흘리 (이집트)', 'Al Ahly (Égypte)', 'Al Ahly (Ägypten)', 'Al Ahly (Egito)', 'Аль-Ахли (Египет)'),
    zamalek: d('الزمالك', 'Zamalek', 'Zamalek', 'ザマレク', 'ज़मालेक', '扎马雷克', '자말렉', 'Zamalek', 'Zamalek', 'Zamalek', 'Замалек'),
    pubg: d('ببجي موبايل', 'PUBG Mobile', 'PUBG Mobile', 'PUBG Mobile', 'PUBG Mobile', 'PUBG Mobile', 'PUBG Mobile', 'PUBG Mobile', 'PUBG Mobile', 'PUBG Mobile', 'PUBG Mobile'),
    ff: d('فري فاير', 'Free Fire', 'Free Fire', 'Free Fire', 'Free Fire', 'Free Fire', 'Free Fire', 'Free Fire', 'Free Fire', 'Free Fire', 'Free Fire'),
    vanilla: d('فانيليا', 'Vanilla', 'Vainilla', 'バニラ', 'वनीला', '香草', '바닐라', 'Vanille', 'Vanille', 'Baunilha', 'Ваниль'),
    chocolate: d('شوكولاتة', 'Chocolate', 'Chocolate', 'チョコレート', 'चॉकलेट', '巧克力', '초콜릿', 'Chocolat', 'Schokolade', 'Chocolate', 'Шоколад'),
};

export function fmt(s, vars) {
    return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}
