'use client'

import { lazy, Suspense } from 'react'
import { useLanguage } from '@/i18n/language-context'
import { profile, roles, contact, CV_PATH, CV_FILENAME } from '@/data/portfolio'

const HeroScene = lazy(() =>
  import('@/components/hero-scene').then((m) => ({ default: m.HeroScene })),
)

export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="hero" className="hero">
      <div className="hero__glow" aria-hidden />

      <div className="hero__grid">
        <div className="hero__content">
          <span className="badge">{t.hero.available}</span>

          <p className="hero__greeting">{t.hero.greeting}</p>

          <h1 className="hero__name display">
            <span>{profile.firstName}</span>
            <br />
            <span className="gradient-text">{profile.lastName}</span>
          </h1>

          <p className="hero__role">{profile.role}</p>

          <p className="hero__subtitle">{t.hero.subtitle}</p>

          <div className="hero__cta">
            <a href={`mailto:${contact.email}`} className="btn btn--primary">
              {t.hero.ctaContact}
            </a>
            <a href={CV_PATH} download={CV_FILENAME} className="btn btn--secondary">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              {t.hero.ctaCv}
            </a>
          </div>
        </div>

        <div className="hero__canvas-wrap">
          <Suspense fallback={<div className="hero-scene" style={{ background: 'var(--hero-gradient)' }} />}>
            <HeroScene />
          </Suspense>
        </div>
      </div>

      <div className="marquee-wrap">
        <div className="marquee">
          {[...roles, ...roles].map((role, i) => (
            <span key={`${role}-${i}`}>
              {role}
              <span className="dot">✦</span>
            </span>
          ))}
        </div>
      </div>

      <a href="#about" className="hero__scroll">
        {t.hero.scroll}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  )
}
