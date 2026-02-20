import type { Locale, SearchParams } from '@/types'

export function getLocaleFromSearchParams(searchParams?: SearchParams): Locale {
  const raw = searchParams?.lang
  const value = Array.isArray(raw) ? raw[0] : raw
  return value === 'ja' ? 'ja' : 'en'
}

export function buildLocalePath(path: string, locale: Locale): string {
  if (locale === 'ja') {
    return `${path}?lang=ja`
  }
  return path
}