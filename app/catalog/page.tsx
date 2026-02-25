'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  PAINTINGS,
  COLLECTIONS,
  SIZE_META,
  FORMAT_LABELS,
  type Format,
  type SizeKey,
  type Collection,
} from '@/lib/paintings'
import { PaintingCard } from '@/components/PaintingCard'

// ─── ХЕЛПЕРЫ ─────────────────────────────────────────────────────────────────

const ALL_SIZES = Object.keys(SIZE_META) as SizeKey[]

function FilterBtn({
  active, onClick, children,
}: {
  active: boolean; onClick: () => void; children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: 9, letterSpacing: '1.5px',
        textTransform: 'uppercase' as const,
        padding: '7px 16px',
        background: active ? '#1A1A18' : 'transparent',
        color: active ? '#fff' : '#6B6B62',
        border: `1px solid ${active ? '#1A1A18' : 'rgba(26,26,24,0.12)'}`,
        cursor: 'pointer',
        transition: 'all 0.2s',
        whiteSpace: 'nowrap' as const,
      }}
      onMouseEnter={e => {
        if (!active) {
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(196,164,107,0.5)'
          ;(e.currentTarget as HTMLButtonElement).style.color = '#1A1A18'
        }
      }}
      onMouseLeave={e => {
        if (!active) {
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(26,26,24,0.12)'
          ;(e.currentTarget as HTMLButtonElement).style.color = '#6B6B62'
        }
      }}
    >
      {children}
    </button>
  )
}

// ─── ГЛАВНЫЙ КОМПОНЕНТ ───────────────────────────────────────────────────────

export default function CatalogPage() {
  const [activeCollection, setActiveCollection] = useState<Collection>('Все коллекции')
  const [activeFormats, setActiveFormats]   = useState<Format[]>([])
  const [activeSizes, setActiveSizes]       = useState<SizeKey[]>([])
  const [sidebarOpen, setSidebarOpen]       = useState(false)

  function toggleFormat(f: Format) {
    setActiveFormats(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f])
  }
  function toggleSize(s: SizeKey) {
    setActiveSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
  }
  function resetAll() {
    setActiveCollection('Все коллекции')
    setActiveFormats([])
    setActiveSizes([])
  }

  const filtered = useMemo(() => {
    return PAINTINGS.filter(p => {
      // 1. Коллекция
      if (activeCollection !== 'Все коллекции' && p.collection !== activeCollection) return false

      // 2. Формат — хотя бы один из размеров картины совпадает с выбранными форматами
      if (activeFormats.length > 0) {
        const hasMatchFormat = p.sizes.some(s => activeFormats.includes(SIZE_META[s].format))
        if (!hasMatchFormat) return false
      }

      // 3. Размер — картина должна быть доступна в выбранных размерах
      if (activeSizes.length > 0) {
        const hasMatchSize = p.sizes.some(s => activeSizes.includes(s))
        if (!hasMatchSize) return false
      }

      return true
    })
  }, [activeCollection, activeFormats, activeSizes])

  const hasFilters = activeFormats.length > 0 || activeSizes.length > 0 || activeCollection !== 'Все коллекции'

  return (
    <div style={{ minHeight: '100vh', background: '#F9F5EF' }}>

      {/* ── ШАПКА ── */}
      <header style={{
        textAlign: 'center',
        padding: 'clamp(48px,7vh,80px) clamp(24px,5vw,80px) clamp(24px,3vh,36px)',
        borderBottom: '1px solid rgba(26,26,24,0.07)',
        position: 'relative',
      }}>
        {/* Кнопка назад на сайт */}
        <a
          href="https://moodspace.ru"
          style={{
            position: 'absolute', left: 'clamp(24px,5vw,80px)', top: '50%',
            transform: 'translateY(-50%)',
            fontFamily: "'Jost', sans-serif",
            fontSize: 9, letterSpacing: '2px',
            textTransform: 'uppercase',
            color: '#6B6B62',
            display: 'flex', alignItems: 'center', gap: 8,
            transition: 'color 0.2s',
          }}
        >
          ← Сайт
        </a>

        <div style={{
          fontSize: 8, letterSpacing: '5px',
          textTransform: 'uppercase', color: '#C4A46B', marginBottom: 12,
        }}>
          MoodSpace
        </div>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(40px,5.5vw,72px)',
          fontWeight: 300, letterSpacing: '-1px',
          color: '#1A1A18', marginBottom: 8,
        }}>
          Коллекции
        </h1>
        <p style={{
          fontSize: 'clamp(13px,1.1vw,15px)',
          fontWeight: 300, color: '#6B6B62',
        }}>
          Крупноформатные работы 80×120 — 120×240 см
        </p>
      </header>

      {/* ── ФИЛЬТРЫ СВЕРХУ ── */}
      <div style={{
        padding: 'clamp(16px,2.5vh,24px) clamp(24px,5vw,80px)',
        borderBottom: '1px solid rgba(26,26,24,0.07)',
        display: 'flex', flexDirection: 'column', gap: 10,
      }}>

        {/* Формат */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <span style={{
            fontSize: 9, letterSpacing: '3px', textTransform: 'uppercase',
            color: '#6B6B62', minWidth: 60, flexShrink: 0,
          }}>
            Формат
          </span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {(Object.keys(FORMAT_LABELS) as Format[]).map(f => (
              <FilterBtn key={f} active={activeFormats.includes(f)} onClick={() => toggleFormat(f)}>
                {FORMAT_LABELS[f]}
              </FilterBtn>
            ))}
          </div>
        </div>

        {/* Размер */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <span style={{
            fontSize: 9, letterSpacing: '3px', textTransform: 'uppercase',
            color: '#6B6B62', minWidth: 60, flexShrink: 0,
          }}>
            Размер
          </span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {ALL_SIZES.map(s => (
              <FilterBtn key={s} active={activeSizes.includes(s)} onClick={() => toggleSize(s)}>
                {SIZE_META[s].label}
              </FilterBtn>
            ))}
          </div>
        </div>

        {/* Палитра — будет позже */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <span style={{
            fontSize: 9, letterSpacing: '3px', textTransform: 'uppercase',
            color: 'rgba(26,26,24,0.2)', minWidth: 60,
          }}>
            Палитра
          </span>
          <span style={{
            fontSize: 11, fontWeight: 300,
            color: 'rgba(26,26,24,0.3)', fontStyle: 'italic',
          }}>
            Скоро
          </span>
        </div>
      </div>

      {/* ── ТЕЛО: САЙДБАР + СЕТКА ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '220px 1fr',
      }}>

        {/* САЙДБАР — коллекции */}
        <aside style={{
          borderRight: '1px solid rgba(26,26,24,0.07)',
          padding: 'clamp(24px,3.5vh,40px) clamp(20px,2vw,32px)',
          position: 'sticky', top: 0,
          height: 'fit-content',
          alignSelf: 'start',
        }}>
          <div style={{
            fontSize: 8, letterSpacing: '4px',
            textTransform: 'uppercase', color: '#C4A46B', marginBottom: 20,
          }}>
            Коллекции
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {COLLECTIONS.map(col => {
              const isActive = activeCollection === col
              return (
                <button
                  key={col}
                  onClick={() => setActiveCollection(col)}
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(15px,1.35vw,18px)',
                    fontWeight: 300,
                    color: isActive ? '#C4A46B' : '#1A1A18',
                    background: 'none', border: 'none',
                    textAlign: 'left', padding: '9px 0',
                    cursor: 'pointer',
                    transition: 'color 0.2s',
                    borderBottom: isActive
                      ? '1px solid rgba(196,164,107,0.35)'
                      : '1px solid transparent',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = '#C4A46B'
                  }}
                  onMouseLeave={e => {
                    if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = '#1A1A18'
                  }}
                >
                  {col}
                </button>
              )
            })}
          </nav>

          {/* Сброс */}
          {hasFilters && (
            <button
              onClick={resetAll}
              style={{
                marginTop: 24,
                fontFamily: "'Jost', sans-serif",
                fontSize: 9, letterSpacing: '2px',
                textTransform: 'uppercase',
                color: '#6B6B62', background: 'none',
                border: '1px solid rgba(26,26,24,0.1)',
                padding: '9px 14px', cursor: 'pointer',
                transition: 'all 0.2s', width: '100%',
              }}
            >
              Сбросить фильтры
            </button>
          )}
        </aside>

        {/* СЕТКА */}
        <main style={{ padding: 'clamp(24px,3.5vh,40px) clamp(20px,3vw,48px)' }}>

          {/* Счётчик */}
          <div style={{
            fontSize: 11, fontWeight: 300, color: '#6B6B62',
            letterSpacing: '1px', marginBottom: 24,
          }}>
            {filtered.length === 0 ? 'Нет работ'
              : filtered.length === 1 ? '1 работа'
              : filtered.length < 5 ? `${filtered.length} работы`
              : `${filtered.length} работ`}
          </div>

          {/* Пусто */}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 32, fontWeight: 300, color: '#1A1A18', marginBottom: 10,
              }}>
                Ничего не найдено
              </div>
              <p style={{ fontSize: 13, fontWeight: 300, color: '#6B6B62', marginBottom: 20 }}>
                Попробуйте изменить параметры
              </p>
              <button
                onClick={resetAll}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 9, letterSpacing: '2px',
                  textTransform: 'uppercase',
                  padding: '11px 28px',
                  background: '#1A1A18', color: '#fff',
                  border: 'none', cursor: 'pointer',
                }}
              >
                Сбросить фильтры
              </button>
            </div>
          )}

          {/* Сетка карточек */}
          {filtered.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: 'clamp(16px,2vw,28px)',
            }}>
              {filtered.map(p => (
                <PaintingCard key={p.id} painting={p} />
              ))}
            </div>
          )}

          {/* Не нашли? */}
          <div style={{
            marginTop: 64,
            padding: 'clamp(28px,4vh,44px) clamp(24px,3vw,44px)',
            border: '1px solid rgba(26,26,24,0.07)',
            textAlign: 'center',
            background: '#FEFDF8',
          }}>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(22px,2.5vw,32px)',
              fontWeight: 300, marginBottom: 8,
            }}>
              Не нашли подходящую работу?
            </div>
            <p style={{
              fontSize: 13, fontWeight: 300, color: '#6B6B62',
              marginBottom: 20, lineHeight: 1.7,
            }}>
              Подберём под ваш интерьер или создадим по вашей концепции
            </p>
            <a
              href="https://moodspace.ru/#selection"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                fontFamily: "'Jost', sans-serif",
                fontSize: 10, letterSpacing: '2px',
                textTransform: 'uppercase', fontWeight: 500,
                padding: '14px 36px',
                background: '#1A1A18', color: '#fff',
              }}
            >
              Запросить подбор →
            </a>
          </div>
        </main>
      </div>
    </div>
  )
}
