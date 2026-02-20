import Link from 'next/link'
import type { Locale, Page, SiteSettings } from '@/types'
import Navigation from '@/components/Navigation'
import LanguageSwitcher from '@/components/LanguageSwitcher'

interface HeaderProps {
  siteSettings: SiteSettings | null
  pages: Page[]
  locale: Locale
  currentSlug?: string
}

export default function Header({ siteSettings, pages, locale, currentSlug }: HeaderProps) {
  const companyName = siteSettings?.metadata?.company_name || 'Sakura Real Estate'
  const tagline = siteSettings?.metadata?.tagline || 'Trusted Real Estate Partner in Japan'
  const logo = siteSettings?.metadata?.logo

  return (
    <header className="border-b border-gray-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-6">
        <Link href="/" className="flex items-center gap-4">
          {logo && (
            <img
              src={`${logo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
              alt={companyName}
              width={60}
              height={60}
              className="h-12 w-12 rounded-full object-cover"
            />
          )}
          <div>
            <p className="text-lg font-semibold text-gray-900">{companyName}</p>
            <p className="text-sm text-gray-500">{tagline}</p>
          </div>
        </Link>
        <div className="flex items-center gap-6">
          <Navigation pages={pages} locale={locale} currentSlug={currentSlug} />
          <LanguageSwitcher locale={locale} currentSlug={currentSlug} />
        </div>
      </div>
    </header>
  )
}