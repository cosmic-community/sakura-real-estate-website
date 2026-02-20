import Link from 'next/link'
import type { Locale } from '@/types'
import { buildLocalePath } from '@/lib/locale'

interface LanguageSwitcherProps {
  locale: Locale
  currentSlug?: string
}

export default function LanguageSwitcher({ locale, currentSlug }: LanguageSwitcherProps) {
  const path = currentSlug && currentSlug !== 'home' ? `/${currentSlug}` : '/'
  const nextLocale = locale === 'ja' ? 'en' : 'ja'
  const href = buildLocalePath(path, nextLocale)

  return (
    <Link
      href={href}
      className="rounded-full border border-gray-300 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-700 hover:border-gray-900 hover:text-gray-900"
    >
      {nextLocale === 'ja' ? '日本語' : 'English'}
    </Link>
  )
}