'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  PAINTINGS,
  SIZE_META,
  PRICE_MATRIX,
  FORMAT_LABELS,
  formatPrice,
  getSrcForSize,
  type SizeKey,
} from '@/lib/paintings'

export default function PaintingPage({ params }: { params: { id: string } }) {
  const painting = PAINTINGS.find(p => p.id === params.id)
  if (!painting) notFound()

  const [selectedSize, setSelectedSize] = useState<SizeKey>(painting.defaultSize)
  const [imgError, setImgError] = useState(false)

  const currentSrc    = getSrcForSize(painting, selectedSize)
  const currentMeta   = SIZE_META[selectedSize]
  const currentPrice  = PRICE_MATRIX[selectedSize]

  // Соседние картины (пред/след)
  const idx  = PAINTINGS.findIndex(p => p.id === painting.id)
  const prev = PAINTINGS[idx - 1]
  const next = PAINTINGS[idx + 1]

  return (
    <div style={{ minHeight: '100vh', background: '#F9F5EF' }}>

      {/* ── НАВИГАЦИЯ ── */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 clamp(24px,5vw,80px)',
        height: 64,
        borderBottom: '1px solid rgba(26,26,24,0.07)',
        position: 'sticky', top: 0,
        background: '#F9F5EF', zIndex: 50,
      }}>
        <Link href="/catalog" style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 9, letterSpacing: '2px',
          textTransform: 'uppercase', color: '#6B6B62',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          ← Каталог
        </Link>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 15, fontWeight: 300, letterSpacing: '2px',
          textTransform: 'uppercase', color: '#1A1A18',
        }}>
          Mood<em style={{ fontStyle: 'italic', color: '#C4A46B' }}>Space</em>
        </div>
        <a href="https://moodspace.ru" style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 9, letterSpacing: '2px',
          textTransform: 'uppercase', color: '#6B6B62',
        }}>
          Сайт →
        </a>
      </nav>

      {/* ── ТЕЛО ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 420px',
        gap: 0,
        minHeight: 'calc(100vh - 64px)',
      }}>

        {/* ФОТО */}
        <div style={{
          background: '#EFEAE0',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 'clamp(32px,6vh,80px)',
          position: 'sticky', top: 64,
          height: 'calc(100vh - 64px)',
        }}>
          <div style={{
            position: 'relative',
            maxHeight: '80vh',
            maxWidth: '100%',
            aspectRatio: String(currentMeta.aspect),
            transition: 'aspect-ratio 0.4s ease',
          }}>
            <Image
              src={imgError
                ? `https://placehold.co/800x1200/E8E3DA/9B9B95?text=${encodeURIComponent(painting.name)}`
                : currentSrc
              }
              alt={painting.name}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              style={{ objectFit: 'contain' }}
              onError={() => setImgError(true)}
              priority
            />
          </div>
        </div>

        {/* ИНФО */}
        <div style={{
          padding: 'clamp(32px,5vh,60px) clamp(24px,3vw,48px)',
          borderLeft: '1px solid rgba(26,26,24,0.07)',
          overflowY: 'auto',
        }}>

          {/* Коллекция */}
          <div style={{
            fontSize: 8, letterSpacing: '4px',
            textTransform: 'uppercase', color: '#C4A46B',
            marginBottom: 10,
          }}>
            {painting.collection}
          </div>

          {/* Название */}
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(32px,3.5vw,52px)',
            fontWeight: 300, lineHeight: 1.05,
            letterSpacing: '-0.5px', color: '#1A1A18',
            marginBottom: 6,
          }}>
            {painting.name}
          </h1>

          {/* Стиль */}
          <div style={{
            fontSize: 12, fontWeight: 300, color: '#6B6B62',
            marginBottom: 32,
          }}>
            {painting.style}
          </div>

          {/* ЦЕНА — меняется при выборе размера */}
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(36px,4vw,52px)',
            fontWeight: 300, color: '#1A1A18',
            marginBottom: 6,
            transition: 'all 0.25s',
          }}>
            {formatPrice(currentPrice)}
          </div>
          <div style={{
            fontSize: 11, fontWeight: 300, color: '#6B6B62',
            marginBottom: 32,
          }}>
            Холст · хлопок 380 г/м² · подрамник 50 мм
          </div>

          {/* ВЫБОР РАЗМЕРА */}
          <div style={{ marginBottom: 32 }}>
            <div style={{
              fontSize: 9, letterSpacing: '3px',
              textTransform: 'uppercase', color: '#6B6B62',
              marginBottom: 12,
            }}>
              Размер
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {painting.sizes.map(s => {
                const isActive = selectedSize === s
                return (
                  <button
                    key={s}
                    onClick={() => { setSelectedSize(s); setImgError(false) }}
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 11, letterSpacing: '1px',
                      padding: '9px 16px',
                      background: isActive ? '#1A1A18' : 'transparent',
                      color: isActive ? '#fff' : '#6B6B62',
                      border: `1px solid ${isActive ? '#1A1A18' : 'rgba(26,26,24,0.12)'}`,
                      cursor: 'pointer', transition: 'all 0.2s',
                    }}
                  >
                    {SIZE_META[s].label}
                    {' '}
                    <span style={{
                      fontSize: 10, color: isActive ? 'rgba(255,255,255,0.6)' : '#C4A46B',
                    }}>
                      {formatPrice(PRICE_MATRIX[s])}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* ФОРМАТ */}
          <div style={{
            display: 'flex', gap: 20, marginBottom: 32,
            padding: '16px 0',
            borderTop: '1px solid rgba(26,26,24,0.07)',
            borderBottom: '1px solid rgba(26,26,24,0.07)',
          }}>
            <div>
              <div style={{ fontSize: 8, letterSpacing: '3px', textTransform: 'uppercase', color: '#C4A46B', marginBottom: 4 }}>
                Формат
              </div>
              <div style={{ fontSize: 13, fontWeight: 300 }}>
                {FORMAT_LABELS[currentMeta.format]}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 8, letterSpacing: '3px', textTransform: 'uppercase', color: '#C4A46B', marginBottom: 4 }}>
                Размер
              </div>
              <div style={{ fontSize: 13, fontWeight: 300 }}>
                {currentMeta.label}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 8, letterSpacing: '3px', textTransform: 'uppercase', color: '#C4A46B', marginBottom: 4 }}>
                Производство
              </div>
              <div style={{ fontSize: 13, fontWeight: 300 }}>
                3–5 дней
              </div>
            </div>
          </div>

          {/* CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
            <a
              href={`https://moodspace.ru/order?id=${painting.id}&size=${selectedSize}`}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
                fontFamily: "'Jost', sans-serif",
                fontSize: 10, letterSpacing: '2.5px',
                textTransform: 'uppercase', fontWeight: 500,
                padding: '18px 32px',
                background: '#1A1A18', color: '#fff',
                transition: 'background 0.25s',
              }}
            >
              Заказать · {formatPrice(currentPrice)}
            </a>
            <a
              href="https://moodspace.ru/#consultation"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Jost', sans-serif",
                fontSize: 10, letterSpacing: '2px',
                textTransform: 'uppercase', fontWeight: 400,
                padding: '16px 32px',
                background: 'transparent', color: '#1A1A18',
                border: '1px solid rgba(26,26,24,0.2)',
                transition: 'border-color 0.2s',
              }}
            >
              Спросить консультанта
            </a>
          </div>

          {/* Доставка */}
          <div style={{
            fontSize: 11, fontWeight: 300, color: '#6B6B62',
            lineHeight: 1.8,
          }}>
            Доставка по всей России · упаковка в жёсткий короб ·<br />
            безусловная гарантия — переделаем или вернём деньги
          </div>
        </div>
      </div>

      {/* ── PREV / NEXT ── */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        padding: 'clamp(24px,3vh,36px) clamp(24px,5vw,80px)',
        borderTop: '1px solid rgba(26,26,24,0.07)',
      }}>
        {prev ? (
          <Link href={`/catalog/${prev.id}`} style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 9, letterSpacing: '2px',
            textTransform: 'uppercase', color: '#6B6B62',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            ← {prev.name}
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/catalog/${next.id}`} style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 9, letterSpacing: '2px',
            textTransform: 'uppercase', color: '#6B6B62',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            {next.name} →
          </Link>
        ) : <span />}
      </div>
    </div>
  )
}
