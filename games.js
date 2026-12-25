// ألعاب الموقع: كل لعبة سطر واحد هنا. زوّد سطر جديد والصفحة بتكبر لوحدها.
// published: false  = مش بتظهر خالص
// downloadable: false = بتظهر بزرار «قريبًا» من غير تنزيل
export const GAMES = [
  {
    id: 'matamna',
    name: 'مطعمنا',
    nameKey: 'gameMatamna',
    tagline: 'لعبة مطعم بالمنظور الأول: بتطبخ وتخدم الزباين، وكل يوم بتكبّر مطعمك وتشتري معدات أحسن. بتشتغل من غير نت، ومع أصحابك على نفس الواي فاي.',
    icon: '🍽️',
    iconUrl: 'games/mat-icon-small.png',
    version: '3.9.7d',
    build: '131',
    sizeMB: 4.2,
    apk: 'https://hasema-vote.github.io/matamna-game/matamna-131.apk',
    published: true,
    downloadable: false
  },
  {
    id: 'etsanab',
    name: 'اتنصب عليك',
    nameKey: 'gameEtsanab',
    tagline: 'لعبة مقالب: بتلعبها مع أصحابك.',
    icon: '🎭',
    iconUrl: 'games/etn-icon-small.png',
    version: '1.10',
    build: '',
    sizeMB: null,
    apk: '',
    published: true,
    downloadable: false
  }
];
