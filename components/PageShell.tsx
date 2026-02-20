import type { ReactNode } from 'react'
import type { Locale } from '@/types'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getPages, getSiteSettings } from '@/lib/cosmic'

interface PageShellProps {
  children: ReactNode
  locale: Locale
  currentSlug?: string
}

export default async function PageShell({ children, locale, currentSlug }: PageShellProps) {
  const [siteSettings, pages] = await Promise.all([getSiteSettings(locale), getPages(locale)])

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        siteSettings={siteSettings}
        pages={pages}
        locale={locale}
        currentSlug={currentSlug}
      />
      <main className="flex-1">{children}</main>
      <Footer siteSettings={siteSettings} />
    </div>
  )
}