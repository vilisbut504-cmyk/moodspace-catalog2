/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Яндекс.Диск (прямые ссылки через getfile)
      { protocol: 'https', hostname: 'downloader.disk.yandex.ru' },
      { protocol: 'https', hostname: '*.yandex.net' },
      // Vercel Blob (если загрузите туда)
      { protocol: 'https', hostname: '*.public.blob.vercel-storage.com' },
      // Tilda CDN (фото уже загруженные в Tilda)
      { protocol: 'https', hostname: 'static.tildacdn.com' },
      // Любой другой хостинг (убрать в продакшне)
      { protocol: 'https', hostname: '**' },
    ],
  },
}

module.exports = nextConfig
