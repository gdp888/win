/**
 * Глобальные данные сайта.
 * Меняешь здесь — обновляется везде (header, footer, SEO, schema.org).
 */

export const site = {
  brand: 'Алюминиевые конструкции',
  brandShort: 'АК',
  tagline: 'Алюминиевые светопрозрачные конструкции в Москве и МО',
  description:
    'Проектируем, производим и монтируем алюминиевые окна, двери, раздвижные системы, фасады и перголы. Профильные системы АЛРОКС, Краус, Виднал и Provedal.',
  // После деплоя на прод-хостинг заменим на боевой домен.
  url: 'https://okna888.com',
  locale: 'ru-RU',
  language: 'ru',

  // Контакты
  phone: '+7 993 601-11-48',
  phoneHref: '+79936011148',
  email: 'okna888.com@mail.ru',
  address: {
    locality: 'Москва',
    region: 'Москва',
    street: 'ул. Большая Тульская, 11',
    country: 'RU',
  },
  workHours: 'Пн–Пт 09:00–20:00 · Сб 10:00–18:00 · Вс — выходной',

  // Профильные системы, с которыми работаем
  profileSystems: ['АЛРОКС', 'Краус', 'Виднал', 'Provedal'],

  // Соцсети и мессенджеры временно не подключены:
  // ссылки Telegram/WhatsApp добавим после выбора аккаунтов и номеров.
  // social: {
  //   telegram: '',
  //   whatsapp: '',
  //   youtube: '',
  // },
} as const;

export type Site = typeof site;

/** Основная навигация */
export const nav = [
  { href: '/', label: 'Главная' },
  { href: '/services/', label: 'Услуги' },
  { href: '/blog/', label: 'Блог' },
  { href: '/about/', label: 'О компании' },
  { href: '/contacts/', label: 'Контакты' },
] as const;

export type NavItem = (typeof nav)[number];
