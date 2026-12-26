export interface ProvedalModel {
  slug: '2-polozny' | '3-polozny' | '4-polozny';
  name: string;
  series: string;
  rails: string;
  frameDepth: string;
  sashDepth: string;
  glazing: string;
  sashes: string;
  bestFor: string;
  short: string;
  note: string;
}

export const provedalModels: ProvedalModel[] = [
  {
    slug: '2-polozny',
    name: '2-полозный',
    series: 'Provedal Standart C640',
    rails: '2',
    frameDepth: '60 мм',
    sashDepth: '22 мм',
    glazing: 'стекло 4–6 мм или однокамерный стеклопакет до 16 мм',
    sashes: '2–6 створок',
    bestFor: 'стандартные балконы и лоджии',
    short:
      'Базовая холодная система для большинства балконов: лёгкая, доступная по цене и удобная в эксплуатации.',
    note: 'Рама 60 мм, створка 22 мм. Раздвижные створки не требуют места для распахивания.',
  },
  {
    slug: '3-polozny',
    name: '3-полозный',
    series: 'Provedal Extra C960',
    rails: '3',
    frameDepth: '90 мм',
    sashDepth: '22 мм',
    glazing: 'стекло 4–6 мм или однокамерный стеклопакет до 16 мм',
    sashes: 'до 6 створок',
    bestFor: 'широкие балконы, лоджии и проёмы, где нужно больше створок',
    short:
      'Трёхполозная система для широких проёмов: створки разъезжаются в три ряда, открывая больше пространства.',
    note: 'Рама 90 мм, створка 22 мм. Подходит, когда двухполозной схемы не хватает по ширине.',
  },
  {
    slug: '4-polozny',
    name: '4-полозный',
    series: '4-полозное исполнение на базе профилей Provedal',
    rails: '4',
    frameDepth: 'по спецификации',
    sashDepth: '22 мм',
    glazing: 'стекло 4–6 мм или стеклопакет до 16 мм',
    sashes: '4 и более створок',
    bestFor: 'широкие проёмы, террасы и большие лоджии',
    short:
      'Четырёхполозная схема на базе профилей Provedal: больше створок и широкий световой проём без распашных дверей.',
    note: 'Официальный каталог Provedal включает C640 (2 полозья) и C960 (3 полозья); 4-полозные конструкции собираются по индивидуальной спецификации. В обиходе их называют C960-4 или 4-полозная C640.',
  },
];

export function getProvedalModel(slug: ProvedalModel['slug']): ProvedalModel {
  const model = provedalModels.find((item) => item.slug === slug);
  if (!model) throw new Error(`Unknown Provedal model: ${slug}`);
  return model;
}
