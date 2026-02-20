// app/[slug]/page.tsx
import { notFound } from 'next/navigation'
import type { SearchParams } from '@/types'
import PageShell from '@/components/PageShell'
import Hero from '@/components/Hero'
import PageContent from '@/components/PageContent'
import { getLocaleFromSearchParams } from '@/lib/locale'
import { getPageBySlug } from '@/lib/cosmic'

export async function generateMetadata({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<SearchParams>
}) {
  const { slug } = await params
  const query = await searchParams
  const locale = getLocaleFromSearchParams(query)
  const page = await getPageBySlug(slug, locale)

  return {
    title: page?.metadata?.seo_title || page?.metadata?.page_title || page?.title || 'Page',
    description: page?.metadata?.seo_description || ''
  }
}

export default async function Page({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<SearchParams>
}) {
  const { slug } = await params
  const query = await searchParams
  const locale = getLocaleFromSearchParams(query)
  const page = await getPageBySlug(slug, locale)

  if (!page) {
    notFound()
  }

  return (
    <PageShell locale={locale} currentSlug={slug}>
      <Hero
        heading={page?.metadata?.hero_heading}
        subheading={page?.metadata?.hero_subheading}
        image={page?.metadata?.featured_image}
      />
      <PageContent content={page?.metadata?.body_content} />
    </PageShell>
  )
}