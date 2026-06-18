'use client'

import { useEffect, useRef } from 'react'
import { useLanguage } from '@/i18n/language-context'

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add('visible')
      },
      { threshold: 0.12 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}

export function About() {
  const { t } = useLanguage()
  const ref = useReveal()

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="section-label">{t.about.label}</p>
            <h2 className="section__title display">{t.about.title}</h2>
          </div>
          <span className="section-number" aria-hidden>01</span>
        </div>

        <div className="grid-2 reveal" ref={ref}>
          <article className="card">
            <div className="card__header">
              <h3 className="card__title">{t.about.objectiveTitle}</h3>
            </div>
            <div className="card__body">
              <ul className="list">
                {t.about.objective.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>

          <article className="card">
            <div className="card__header">
              <h3 className="card__title">{t.about.summaryTitle}</h3>
            </div>
            <div className="card__body">
              <ul className="list">
                {t.about.summary.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
