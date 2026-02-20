import type { SearchParams } from '@/types'
import PageShell from '@/components/PageShell'
import Hero from '@/components/Hero'
import PageContent from '@/components/PageContent'
import { getLocaleFromSearchParams } from '@/lib/locale'
import { getPageBySlug } from '@/lib/cosmic'

export async function generateMetadata({
  searchParams
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const locale = getLocaleFromSearchParams(params)
  const page = await getPageBySlug('home', locale)

  return {
    title: page?.metadata?.seo_title || page?.metadata?.page_title || 'Home',
    description: page?.metadata?.seo_description || ''
  }
}

export default async function HomePage({
  searchParams
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const locale = getLocaleFromSearchParams(params)
  const page = await getPageBySlug('home', locale)

  return (
    <PageShell locale={locale} currentSlug="home">
      <Hero
        heading={page?.metadata?.hero_heading}
        subheading={page?.metadata?.hero_subheading}
        image={page?.metadata?.featured_image}
      />
      <PageContent content={page?.metadata?.body_content} />
    </PageShell>
  )
}