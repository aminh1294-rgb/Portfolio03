'use client'

import { useEffect, useRef } from 'react'
import { experiences } from '@/data/portfolio'
import { useLanguage } from '@/i18n/language-context'

function formatPeriod(
  start: string,
  end: string | null,
  presentLabel: string,
  locale: string,
) {
  const fmt = (iso: string) => {
    const d = new Date(`${iso}-01`)
    return d.toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US', {
      month: 'short',
      year: 'numeric',
    })
  }
  return `${fmt(start)} — ${end ? fmt(end) : presentLabel}`
}

export function Experience() {
  const { t, locale } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible') },
      { threshold: 0.08 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="section-label">{t.experience.label}</p>
            <h2 className="section__title display">{t.experience.title}</h2>
          </div>
          <span className="section-number" aria-hidden>03</span>
        </div>

        <div className="timeline reveal" ref={ref}>
          {experiences.map((job) => (
            <div key={job.id}>
              <p className="timeline__period">
                {formatPeriod(job.period.start, job.period.end, t.experience.present, locale)}
              </p>
              <h3 className="timeline__company">{job.company}</h3>

              {job.projects.map((project) => (
                <article key={project.id} className="card project-card">
                  <div className="card__body">
                    <div className="project-card__head">
                      <div>
                        <h4>{t.experience.projects[project.nameKey]}</h4>
                        <p className="project-card__role">
                          {t.experience.roles[project.roleKey]}
                        </p>
                      </div>
                      <span className="tag">
                        {t.experience.teamSize}: {project.teamSize}
                      </span>
                    </div>
                    <ul className="list">
                      {project.bulletKeys.map((key) => (
                        <li key={key}>{t.experience.bullets[key]}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
