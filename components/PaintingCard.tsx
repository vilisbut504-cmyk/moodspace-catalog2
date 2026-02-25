'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  type Painting,
  type SizeKey,
  SIZE_META,
  PRICE_MATRIX,
  formatPrice,
} from '@/lib/paintings'

interface Props {
  painting: Painting
}

export function PaintingCard({ painting }: Props) {
  const [hovered, setHovered] = useState(false)
  const meta = SIZE_META[painting.defaultSize]
  // Aspect ratio CSS: aspect-ratio: width / height
  // Для вертикальных ~2/3, для квадратов 1/1
  const aspectRatio = meta.aspect  // число: ширина / высота

  return (
    <Link
      href={`/catalog/${painting.id}`}
      style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Фото */}
      <div style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#E8E3DA',
        aspectRatio: String(aspectRatio),
      }}>
        <Image
          src={painting.src}
          alt={painting.name}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          style={{
            objectFit: 'cover',
            transform: hovered ? 'scale(1.04)' : 'scale(1)',
            transition: 'transform 0.6s cubic-bezier(0.4,0,0.2,1)',
          }}
          // Placeholder пока нет фото — убрать когда добавите реальные
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              `https://placehold.co/${Math.round(meta.aspect * 600)}x600/E8E3DA/9B9B95?text=${encodeURIComponent(painting.name)}`
          }}
        />
        {/* Оверлей */}
        <div style={{
          position: 'absolute', inset: 0,
          background: hovered ? 'rgba(26,26,24,0.22)' : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background 0.3s',
        }}>
          <span style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 9, letterSpacing: '2.5px',
            textTransform: 'uppercase',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.7)',
            padding: '10px 20px',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(6px)',
            transition: 'all 0.25s',
          }}>
            Подробнее
          </span>
        </div>
      </div>

      {/* Инфо под фото */}
      <div style={{ paddingTop: 12 }}>
        <div style={{
          fontSize: 8, letterSpacing: '3px',
          textTransform: 'uppercase',
          color: '#C4A46B', marginBottom: 4,
        }}>
          {painting.style}
        </div>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(17px, 1.6vw, 22px)',
          fontWeight: 300, color: '#1A1A18',
          lineHeight: 1.2, marginBottom: 6,
        }}>
          {painting.name}
        </div>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span style={{ fontSize: 11, fontWeight: 300, color: '#6B6B62' }}>
            {meta.label}
          </span>
          <span style={{ fontSize: 14, fontWeight: 400, color: '#1A1A18' }}>
            {formatPrice(PRICE_MATRIX[painting.defaultSize])}
          </span>
        </div>
      </div>
    </Link>
  )
}
