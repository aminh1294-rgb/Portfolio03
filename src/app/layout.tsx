import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import '../index.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ho Thi Thanh Hung | Business Analyst',
  description: 'Business Analyst portfolio — requirements, User Stories, BPMN.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('portfolio-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark');})();`,
          }}
        />
      </head>
      <body className={`${syne.variable} ${dmSans.variable}`}>{children}</body>
    </html>
  )
}
