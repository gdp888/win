export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  dateLabel: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  href: string;
}

export const blogArticles: BlogArticle[] = [
  {
    slug: 'alutech',
    title: 'Алюминиевые профильные системы ALUTECH (Алютех): обзор серий и как выбрать',
    excerpt:
      'Разбираем линейку ALUTECH: тёплые окна ALT W62, W72 и W77, двери, порталы ALT SL130 / SL160 / BF73, фасады ALT F50 и F60, холодные системы ALT C43 и C48. Характеристики, советы по выбору и честное сравнение с другими системами.',
    category: 'Обзор профильной системы',
    date: '2026-12-26',
    dateLabel: '26 декабря 2026',
    readingTime: '9 мин',
    image: '/images/service-windows.jpg',
    imageAlt: 'Алюминиевые окна в профильной системе ALUTECH',
    href: '/blog/alutech/',
  },
];

export const upcomingArticles = [
  'Татпроф (ТАТПРОФ) — серии ТПТ и МП, фасады и холодные системы',
  'СИАЛ / ЛПЗ «Сегал» — фасадные и оконные системы',
  'Реалит (Realit) — тёплые и холодные системы',
  'Provedal — холодное балконное остекление',
  'Алюмарк (Alumark) — московский рынок',
  'Schüco и Reynaers — премиальный импорт',
  'Сравнения: «Алютех или Татпроф», «Алютех или Краус», «Тёплый алюминий или ПВХ»',
];
