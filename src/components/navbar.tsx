'use client'

import { useState } from 'react'
import { useLanguage } from '@/i18n/language-context'
import { useTheme } from '@/context/theme-context'
import { navLinks, contact, CV_PATH, CV_FILENAME } from '@/data/portfolio'

export function Navbar() {
  const { t, locale, toggleLocale } = useLanguage()
  const { isDark, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)

  const scrollTo = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="nav">
      <div className="nav__inner">
        <button type="button" className="nav__logo" onClick={() => scrollTo('hero')}>
          H.T.H
        </button>

        <nav className="nav__links" aria-label="Main">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className="nav__link"
              onClick={() => scrollTo(link.id)}
            >
              {t.nav[link.key]}
            </button>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={toggleLocale}
            aria-label={t.a11y.toggleLanguage}
          >
            {locale === 'en' ? 'VI' : 'EN'}
          </button>

          <button
            type="button"
            className="btn btn--icon"
            onClick={toggleTheme}
            aria-label={t.a11y.toggleTheme}
          >
            {isDark ? (
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <a href={`mailto:${contact.email}`} className="btn btn--primary nav__cta-desktop">
            {t.hero.ctaContact}
          </a>

          <button
            type="button"
            className="btn btn--icon nav__menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
          >
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      <div className={`nav__mobile${open ? ' nav__mobile--open' : ''}`}>
        {navLinks.map((link) => (
          <button
            key={link.id}
            type="button"
            className="nav__mobile-link"
            onClick={() => scrollTo(link.id)}
          >
            {t.nav[link.key]}
          </button>
        ))}
        <div className="nav__mobile-cta">
          <a href={`mailto:${contact.email}`} className="btn btn--primary" style={{ flex: 1 }}>
            {t.hero.ctaContact}
          </a>
          <a href={CV_PATH} download={CV_FILENAME} className="btn btn--secondary" style={{ flex: 1 }}>
            {t.hero.ctaCv}
          </a>
        </div>
      </div>
    </header>
  )
}
