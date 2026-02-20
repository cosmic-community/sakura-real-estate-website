import Link from 'next/link'
import type { Locale, Page } from '@/types'
import { buildLocalePath } from '@/lib/locale'

interface NavigationProps {
  pages: Page[]
  locale: Locale
  currentSlug?: string
}

export default function Navigation({ pages, locale, currentSlug }: NavigationProps) {
  if (!pages || pages.length === 0) {
    return null
  }

  return (
    <nav className="hidden items-center gap-4 text-sm font-medium text-gray-700 md:flex">
      {pages.map((page) => {
        const isHome = page.slug === 'home'
        const href = buildLocalePath(isHome ? '/' : `/${page.slug}`, locale)
        const isActive = currentSlug === page.slug

        return (
          <Link
            key={page.id}
            href={href}
            className={`transition-colors hover:text-gray-900 ${
              isActive ? 'text-gray-900' : 'text-gray-600'
            }`}
          >
            {page.metadata?.page_title || page.title}
          </Link>
        )
      })}
    </nav>
  )
}