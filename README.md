# MoodSpace Catalog

Next.js каталог для сайта MoodSpace. Деплоится на Vercel.

---

## Запуск локально

```bash
npm install
npm run dev
# открыть http://localhost:3000/catalog
```

---

## Деплой на Vercel

```bash
npm install -g vercel
vercel          # первый раз — привяжет к аккаунту
vercel --prod   # продакшн деплой
```

Или через GitHub:
1. Запушить в GitHub репозиторий
2. Vercel Dashboard → New Project → выбрать репо → Deploy
3. Каждый push в `main` = автодеплой

---

## Как добавить фотографии

### Вариант A — папка /public (самый простой)

1. Скачайте фото с Яндекс.Диска на компьютер
2. Переименуйте: `p01.jpg`, `p02.jpg` и т.д.
3. Положите в папку `/public/paintings/`
4. В `lib/paintings.ts` укажите: `src: '/paintings/p01.jpg'`

Размер фото: рекомендуется 1200×1800 px (для вертикальных), JPEG, ~300–500 КБ

### Вариант B — прямые ссылки Яндекс.Диска

1. Откройте файл на disk.yandex.ru
2. Правая кнопка → «Поделиться» → скопировать ссылку
3. Ссылка вида: `https://disk.yandex.ru/i/XXXXXXXX`
4. В `lib/paintings.ts`: `src: 'https://disk.yandex.ru/i/XXXXXXXX'`

⚠️ Минус: если файл удалить с Диска — сломается

### Вариант C — Vercel Blob (надёжнее всего)

1. Vercel Dashboard → Storage → Create Blob Store
2. Upload файлы через интерфейс
3. Получаете URL: `https://xxxx.public.blob.vercel-storage.com/p01.jpg`
4. Вставляете в `src:`

---

## Как добавить новую картину

Откройте `lib/paintings.ts` и добавьте объект в массив `PAINTINGS`:

```typescript
{
  id: 'p22',                         // уникальный ID, не менять потом
  name: 'Название картины',
  collection: 'Огонь и пепел',       // одна из 10 коллекций
  style: 'Абстракция',
  sizes: ['80x120', '100x150', '120x180'],  // доступные размеры
  defaultSize: '100x150',            // показывается по умолчанию
  src: '/paintings/p22.jpg',         // фото в /public/paintings/
},
```

Цена подставляется автоматически из `PRICE_MATRIX` по размеру.

---

## Как изменить цены

Откройте `lib/paintings.ts`, найдите `PRICE_MATRIX`:

```typescript
export const PRICE_MATRIX: Record<SizeKey, number> = {
  '80x120':  18900,   // ← изменить здесь
  '100x100': 21500,
  '100x150': 24900,
  // ...
}
```

Цена автоматически обновится везде: в сетке и на странице картины.

---

## Структура проекта

```
moodspace-catalog/
├── app/
│   ├── layout.tsx              — корневой лейаут, шрифты
│   ├── globals.css             — базовые стили
│   ├── page.tsx                — редирект / → /catalog
│   └── catalog/
│       ├── page.tsx            — список картин + фильтры
│       └── [id]/
│           └── page.tsx        — страница одной картины
├── components/
│   └── PaintingCard.tsx        — карточка в сетке
├── lib/
│   └── paintings.ts            — ВСЕ ДАННЫЕ: картины, цены, коллекции
├── public/
│   └── paintings/              — ← ФОТО СЮДА
├── next.config.js
└── package.json
```

---

## Ссылки из Tilda на каталог

```
Весь каталог:
https://catalog.moodspace.ru/catalog

С открытой коллекцией (в будущем):
https://catalog.moodspace.ru/catalog?collection=Огонь+и+пепел

Конкретная картина:
https://catalog.moodspace.ru/catalog/p01
```

---

## Кастомный домен

Vercel Dashboard → Settings → Domains → Add:
`catalog.moodspace.ru`

В DNS добавить CNAME:
`catalog` → `cname.vercel-dns.com`
