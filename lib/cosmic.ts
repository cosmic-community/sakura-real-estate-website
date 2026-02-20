import { createBucketClient } from '@cosmicjs/sdk'
import type { Locale, Page, SiteSettings } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export async function getSiteSettings(locale: Locale): Promise<SiteSettings | null> {
  try {
    const response = await cosmic.objects
      .find({ type: 'site-settings', locale })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)

    const settings = response.objects?.[0] as SiteSettings | undefined
    return settings || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch site settings')
  }
}

export async function getPages(locale: Locale): Promise<Page[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'pages', locale })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)

    const pages = (response.objects as Page[]).sort((a, b) => {
      const orderA = a.metadata?.sort_order ?? 999
      const orderB = b.metadata?.sort_order ?? 999
      return orderA - orderB
    })

    return pages
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch pages')
  }
}

export async function getPageBySlug(slug: string, locale: Locale): Promise<Page | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'pages', slug, locale })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)

    const page = response.object as Page
    if (!page || !page.metadata) {
      return null
    }

    return page
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch page')
  }
}