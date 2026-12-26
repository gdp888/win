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
    slug: 'tatprof',
    title: 'Алюминиевые профильные системы ТАТПРОФ: обзор серий TWS, TDS, TFS и балконных систем',
    excerpt:
      'Разбираем актуальный каталог ТАТПРОФ: тёплые окна TWS 65 и TWS 72 / HI, ТПТ 95, двери TDS 45 / 65 / 72, порталы TSS 72, фасады TFS 50 и TFS 50FR, балконные системы МП-640. Что подтверждено официально, что уточнять у дилера и с чем сравнить.',
    category: 'Обзор профильной системы',
    date: '2026-12-26',
    dateLabel: '26 декабря 2026',
    readingTime: '9 мин',
    image: '/images/service-facades.jpg',
    imageAlt: 'Алюминиевые профильные системы ТАТПРОФ в фасадном остеклении',
    href: '/blog/tatprof/',
  },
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
  {
    slug: 'teplyy-ili-holodnyy-alyuminiy',
    title: 'Тёплый или холодный алюминий: чем отличаются системы и что выбрать',
    excerpt:
      'Терморазрыв, стеклопакет, конденсат, цена: объясняем разницу между тёплым и холодным алюминиевым профилем и подсказываем, какой вариант выбрать для квартиры, дома, балкона, террасы и офиса.',
    category: 'Полезные советы',
    date: '2026-12-26',
    dateLabel: '26 декабря 2026',
    readingTime: '6 мин',
    image: '/images/service-windows.jpg',
    imageAlt: 'Тёплые и холодные алюминиевые окна: сравнение конструкций',
    href: '/blog/teplyy-ili-holodnyy-alyuminiy/',
  },
  {
    slug: 'alyuminievye-okna-ili-plastikovye',
    title: 'Алюминиевые окна или пластиковые: честное сравнение для квартиры, дома и офиса',
    excerpt:
      'Сравниваем алюминий и ПВХ по прочности, теплоизоляции, звукоизоляции, дизайну, цене и сроку службы. Когда стоит выбрать алюминий, а когда пластик — таблица выбора и разбор частых мифов.',
    category: 'Сравнение',
    date: '2026-12-26',
    dateLabel: '26 декабря 2026',
    readingTime: '7 мин',
    image: '/images/about-production.jpg',
    imageAlt: 'Производство алюминиевых окон: сравнение с пластиковыми конструкциями',
    href: '/blog/alyuminievye-okna-ili-plastikovye/',
  },
  {
    slug: 'osteklenie-balkona-alyuminiem',
    title: 'Остекление балкона алюминием: холодный или тёплый вариант и что учесть',
    excerpt:
      'Как выбрать остекление для балкона: холодный алюминий для неотапливаемого помещения, тёплый — для утеплённого и присоединённого. Сравнение, что учесть перед заказом, частые ошибки и подходящие системы.',
    category: 'Полезные советы',
    date: '2026-12-26',
    dateLabel: '26 декабря 2026',
    readingTime: '6 мин',
    image: '/images/service-sliding.jpg',
    imageAlt: 'Остекление балкона алюминием: раздвижные алюминиевые конструкции',
    href: '/blog/osteklenie-balkona-alyuminiem/',
  },
];

export const upcomingArticles = [
  'СИАЛ / ЛПЗ «Сегал» — фасадные и оконные системы',
  'Реалит (Realit) — тёплые и холодные системы',
  'Provedal — холодное балконное остекление',
  'Алюмарк (Alumark) — московский рынок',
  'Schüco и Reynaers — премиальный импорт',
  'Сравнения: «Алютех или Татпроф», «Алютех или Краус», «Краус или Виднал»',
  'Сколько стоит остекление в 2026 году и от чего зависит цена',
];
