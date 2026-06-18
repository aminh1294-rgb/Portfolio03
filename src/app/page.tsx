'use client'

import App from '@/App'
import { ThemeProvider } from '@/context/theme-context'
import { LanguageProvider } from '@/i18n/language-context'

export default function Page() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ThemeProvider>
  )
}
