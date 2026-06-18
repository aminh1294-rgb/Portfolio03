'use client'

import { useEffect, useRef } from 'react'
import { education } from '@/data/portfolio'
import { useLanguage } from '@/i18n/language-context'

export function Education() {
  const { t, locale } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible') },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const period = (() => {
    const fmt = (iso: string) => {
      const d = new Date(`${iso}-01`)
      return d.toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US', {
        month: 'short',
        year: 'numeric',
      })
    }
    return `${fmt(education.period.start)} — ${fmt(education.period.end)}`
  })()

  return (
    <section id="education" className="section section--muted">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="section-label">{t.education.label}</p>
            <h2 className="section__title display">{t.education.title}</h2>
          </div>
          <span className="section-number" aria-hidden>04</span>
        </div>

        <article className="card reveal" ref={ref} style={{ maxWidth: '48rem' }}>
          <div className="card__body">
            <p className="timeline__period">{period}</p>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0.5rem 0' }}>
              {t.education.major}: {education.major}
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{education.school}</p>
          </div>
        </article>
      </div>
    </section>
  )
}
