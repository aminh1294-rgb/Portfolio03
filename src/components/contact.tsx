'use client'

import { useEffect, useRef } from 'react'
import { contact, profile, CV_PATH, CV_FILENAME } from '@/data/portfolio'
import { useLanguage } from '@/i18n/language-context'

export function Contact() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible') },
      { threshold: 0.12 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const items = [
    { label: t.contact.email, value: contact.email, href: `mailto:${contact.email}` },
    { label: t.contact.phone, value: contact.phoneDisplay, href: `tel:${contact.phone}` },
    { label: t.contact.location, value: contact.location },
  ]

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="section-label">{t.contact.label}</p>
            <h2 className="section__title display">{t.contact.title}</h2>
          </div>
          <span className="section-number" aria-hidden>05</span>
        </div>

        <article className="card contact-card reveal" ref={ref}>
          <div className="contact-card__glow" aria-hidden />
          <div className="contact-card__inner">
            <p style={{ maxWidth: '36rem', fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
              {t.contact.description}
            </p>

            <div className="contact-grid">
              {items.map((item) => (
                <div key={item.label} className="contact-item">
                  <p className="contact-item__label">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="contact-item__value">{item.value}</a>
                  ) : (
                    <p className="contact-item__value">{item.value}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="hero__cta">
              <a href={`mailto:${contact.email}`} className="btn btn--primary">
                {t.contact.cta}
              </a>
              <a href={CV_PATH} download={CV_FILENAME} className="btn btn--secondary">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                {t.hero.ctaCv}
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {year} {profile.firstName} {profile.lastName}. {t.footer.rights}</p>
        <p>{t.footer.built}</p>
      </div>
    </footer>
  )
}
