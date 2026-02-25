import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MoodSpace — Каталог картин',
  description: 'Крупноформатные картины на холсте для интерьера. 80×120 — 120×240 см.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
