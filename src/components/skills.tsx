'use client'

import { useEffect, useRef } from 'react'
import { skills } from '@/data/portfolio'
import { useLanguage } from '@/i18n/language-context'

const skillGroups = [
  { key: 'modeling' as const, items: skills.modeling },
  { key: 'mockup' as const, items: skills.mockup },
  { key: 'management' as const, items: skills.management },
  { key: 'processModeling' as const, items: skills.processModeling },
]

export function Skills() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible') },
      { threshold: 0.1 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="section section--muted">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="section-label">{t.skills.label}</p>
            <h2 className="section__title display">{t.skills.title}</h2>
          </div>
          <span className="section-number" aria-hidden>02</span>
        </div>

        <div className="grid-2 reveal" ref={ref}>
          {skillGroups.map((group) => (
            <article key={group.key} className="card">
              <div className="card__header">
                <h3 className="card__title">{t.skills[group.key]}</h3>
              </div>
              <div className="card__body">
                <div className="skill-tags">
                  {group.items.map((skill) => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
