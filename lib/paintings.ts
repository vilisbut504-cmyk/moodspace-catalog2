// ─────────────────────────────────────────────────────────────────────────────
// MOODSPACE — БАЗА ДАННЫХ КАРТИН
//
// КАК ДОБАВИТЬ КАРТИНУ:
//   1. Добавьте объект в массив PAINTINGS
//   2. Положите фото в /public/paintings/ВАШ_ФАЙЛ.jpg
//   3. Укажите src: '/paintings/ВАШ_ФАЙЛ.jpg'
//
// КАК ИСПОЛЬЗОВАТЬ ФОТО С ЯНДЕКС.ДИСКА:
//   1. Откройте файл на Яндекс.Диске
//   2. Нажмите «Поделиться» → скопируйте публичную ссылку
//   3. Используйте её напрямую: src: 'https://disk.yandex.ru/i/XXXXX'
//   Или скачайте и положите в /public/paintings/ — надёжнее
// ─────────────────────────────────────────────────────────────────────────────

// ── ТИПЫ ─────────────────────────────────────────────────────────────────────

export type Format = 'vertical' | 'horizontal' | 'square' | 'panorama'

export type SizeKey =
  | '80x120'
  | '100x150'
  | '120x180'
  | '90x180'
  | '100x200'
  | '120x240'
  | '100x100'
  | '120x120'

export interface Painting {
  id: string
  name: string
  collection: string
  style: string
  // Доступные размеры. Цена берётся из PRICE_MATRIX по ключу размера.
  sizes: SizeKey[]
  defaultSize: SizeKey
  // src — одно фото для всех размеров.
  // srcBySizes — разные фото под разные размеры (необязательно).
  src: string
  srcBySizes?: Partial<Record<SizeKey, string>>
}

// ── ПРАЙС-МАТРИЦА ─────────────────────────────────────────────────────────────
// Цена одинакова для всех картин одного размера

export const PRICE_MATRIX: Record<SizeKey, number> = {
  '80x120':  18900,
  '100x100': 21500,
  '100x150': 24900,
  '90x180':  28500,
  '120x120': 31200,
  '100x200': 34900,
  '120x180': 36500,
  '120x240': 42900,
}

// ── РАЗМЕРЫ — метаданные ──────────────────────────────────────────────────────

export const SIZE_META: Record<SizeKey, { label: string; format: Format; aspect: number }> = {
  '80x120':  { label: '80×120 см',  format: 'vertical',   aspect: 80 / 120  },
  '100x150': { label: '100×150 см', format: 'vertical',   aspect: 100 / 150 },
  '120x180': { label: '120×180 см', format: 'vertical',   aspect: 120 / 180 },
  '90x180':  { label: '90×180 см',  format: 'vertical',   aspect: 90 / 180  },
  '100x200': { label: '100×200 см', format: 'vertical',   aspect: 100 / 200 },
  '120x240': { label: '120×240 см', format: 'vertical',   aspect: 120 / 240 },
  '100x100': { label: '100×100 см', format: 'square',     aspect: 1         },
  '120x120': { label: '120×120 см', format: 'square',     aspect: 1         },
}

// ── 10 КОЛЛЕКЦИЙ ─────────────────────────────────────────────────────────────

export const COLLECTIONS = [
  'Все коллекции',
  'Огонь и пепел',
  'Тихие воды',
  'Экспрессия',
  'Урбан',
  'Золотой час',
  'Серебряный туман',
  'Тёмная материя',
  'Весенний ветер',
  'Геометрия',
  'Монохром',
] as const

export type Collection = typeof COLLECTIONS[number]

// ── ФОРМАТЫ — подписи ─────────────────────────────────────────────────────────

export const FORMAT_LABELS: Record<Format, string> = {
  vertical:   'Вертикальная',
  horizontal: 'Горизонтальная',
  square:     'Квадрат',
  panorama:   'Панорама',
}

// ── КАРТИНЫ ───────────────────────────────────────────────────────────────────
// ⬇ МЕНЯЙТЕ src НА СВОИ ССЫЛКИ

export const PAINTINGS: Painting[] = [

  // ─── Огонь и пепел ───────────────────────────────────────────────────────
  {
    id: 'p01',
    name: 'Огненная абстракция',
    collection: 'Огонь и пепел',
    style: 'Абстракция',
    sizes: ['80x120', '100x150', '120x180', '100x200', '120x240'],
    defaultSize: '120x240',
    src: '/paintings/p01.jpg',
  },
  {
    id: 'p02',
    name: 'Охровый закат',
    collection: 'Огонь и пепел',
    style: 'Абстракция',
    sizes: ['80x120', '100x150', '120x180'],
    defaultSize: '100x150',
    src: '/paintings/p02.jpg',
  },

  // ─── Тихие воды ──────────────────────────────────────────────────────────
  {
    id: 'p03',
    name: 'Спокойствие тумана',
    collection: 'Тихие воды',
    style: 'Минимализм',
    sizes: ['90x180', '100x200', '120x240'],
    defaultSize: '120x240',
    src: '/paintings/p03.jpg',
  },
  {
    id: 'p04',
    name: 'Гармония золота',
    collection: 'Тихие воды',
    style: 'Минимализм',
    sizes: ['80x120', '100x150', '120x180', '100x200', '120x240'],
    defaultSize: '120x240',
    src: '/paintings/p04.jpg',
  },
  {
    id: 'p05',
    name: 'Серебряный рассвет',
    collection: 'Тихие воды',
    style: 'Минимализм',
    sizes: ['100x100', '120x120'],
    defaultSize: '120x120',
    src: '/paintings/p05.jpg',
  },

  // ─── Экспрессия ──────────────────────────────────────────────────────────
  {
    id: 'p06',
    name: 'Палитра эмоций',
    collection: 'Экспрессия',
    style: 'Экспрессия',
    sizes: ['80x120', '100x150', '120x180', '120x240'],
    defaultSize: '120x180',
    src: '/paintings/p06.jpg',
  },
  {
    id: 'p07',
    name: 'Внутренний вихрь',
    collection: 'Экспрессия',
    style: 'Экспрессия',
    sizes: ['80x120', '100x150', '120x180'],
    defaultSize: '100x150',
    src: '/paintings/p07.jpg',
  },

  // ─── Урбан ───────────────────────────────────────────────────────────────
  {
    id: 'p08',
    name: 'Городской ритм',
    collection: 'Урбан',
    style: 'Урбан',
    sizes: ['90x180', '100x200', '120x240'],
    defaultSize: '90x180',
    src: '/paintings/p08.jpg',
  },
  {
    id: 'p09',
    name: 'Бетонная поэзия',
    collection: 'Урбан',
    style: 'Урбан',
    sizes: ['80x120', '100x150', '120x180'],
    defaultSize: '120x180',
    src: '/paintings/p09.jpg',
  },

  // ─── Золотой час ─────────────────────────────────────────────────────────
  {
    id: 'p10',
    name: 'Золотой час',
    collection: 'Золотой час',
    style: 'Пейзаж',
    sizes: ['80x120', '100x150', '120x180', '100x200', '120x240'],
    defaultSize: '120x180',
    src: '/paintings/p10.jpg',
  },
  {
    id: 'p11',
    name: 'Медовый свет',
    collection: 'Золотой час',
    style: 'Абстракция',
    sizes: ['100x100', '120x120', '80x120'],
    defaultSize: '100x100',
    src: '/paintings/p11.jpg',
  },

  // ─── Серебряный туман ────────────────────────────────────────────────────
  {
    id: 'p12',
    name: 'Утренний иней',
    collection: 'Серебряный туман',
    style: 'Минимализм',
    sizes: ['80x120', '100x150', '120x180', '90x180'],
    defaultSize: '100x150',
    src: '/paintings/p12.jpg',
  },
  {
    id: 'p13',
    name: 'Туманная долина',
    collection: 'Серебряный туман',
    style: 'Пейзаж',
    sizes: ['90x180', '100x200', '120x240'],
    defaultSize: '90x180',
    src: '/paintings/p13.jpg',
  },

  // ─── Тёмная материя ──────────────────────────────────────────────────────
  {
    id: 'p14',
    name: 'Бездна',
    collection: 'Тёмная материя',
    style: 'Абстракция',
    sizes: ['80x120', '100x150', '120x180', '100x200', '120x240'],
    defaultSize: '120x180',
    src: '/paintings/p14.jpg',
  },
  {
    id: 'p15',
    name: 'Ночная река',
    collection: 'Тёмная материя',
    style: 'Пейзаж',
    sizes: ['90x180', '100x200'],
    defaultSize: '90x180',
    src: '/paintings/p15.jpg',
  },

  // ─── Весенний ветер ───────────────────────────────────────────────────────
  {
    id: 'p16',
    name: 'Первый цвет',
    collection: 'Весенний ветер',
    style: 'Природа',
    sizes: ['80x120', '100x150', '120x180'],
    defaultSize: '100x150',
    src: '/paintings/p16.jpg',
  },
  {
    id: 'p17',
    name: 'Цветущий туман',
    collection: 'Весенний ветер',
    style: 'Природа',
    sizes: ['100x100', '120x120', '80x120'],
    defaultSize: '120x120',
    src: '/paintings/p17.jpg',
  },

  // ─── Геометрия ───────────────────────────────────────────────────────────
  {
    id: 'p18',
    name: 'Архитектура формы',
    collection: 'Геометрия',
    style: 'Геометрия',
    sizes: ['100x100', '120x120', '80x120', '100x150'],
    defaultSize: '100x100',
    src: '/paintings/p18.jpg',
  },
  {
    id: 'p19',
    name: 'Золотое сечение',
    collection: 'Геометрия',
    style: 'Геометрия',
    sizes: ['80x120', '100x150', '120x180', '120x240'],
    defaultSize: '120x180',
    src: '/paintings/p19.jpg',
  },

  // ─── Монохром ─────────────────────────────────────────────────────────────
  {
    id: 'p20',
    name: 'Серая тишина',
    collection: 'Монохром',
    style: 'Минимализм',
    sizes: ['80x120', '100x150', '120x180', '90x180', '100x200', '120x240'],
    defaultSize: '120x180',
    src: '/paintings/p20.jpg',
  },
  {
    id: 'p21',
    name: 'Чёрный квадрат 2.0',
    collection: 'Монохром',
    style: 'Минимализм',
    sizes: ['100x100', '120x120'],
    defaultSize: '100x100',
    src: '/paintings/p21.jpg',
  },
]

// ── ХЕЛПЕРЫ ───────────────────────────────────────────────────────────────────

export function formatPrice(price: number) {
  return price.toLocaleString('ru-RU') + '\u00A0₽'
}

export function getPriceForSize(size: SizeKey) {
  return PRICE_MATRIX[size]
}

export function getPaintingById(id: string) {
  return PAINTINGS.find(p => p.id === id)
}

// Получить фото для конкретного размера (если есть отдельные, иначе общее)
export function getSrcForSize(painting: Painting, size: SizeKey) {
  return painting.srcBySizes?.[size] ?? painting.src
}
