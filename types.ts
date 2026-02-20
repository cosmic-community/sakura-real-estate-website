export type Locale = 'en' | 'ja'
export type SearchParams = Record<string, string | string[] | undefined>

export interface CosmicFile {
  url: string
  imgix_url: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, unknown>
  type?: string
  created_at?: string
  modified_at?: string
}

export interface Page extends CosmicObject {
  type: 'pages'
  metadata: {
    page_title?: string
    hero_heading?: string
    hero_subheading?: string
    body_content?: string
    featured_image?: CosmicFile
    seo_title?: string
    seo_description?: string
    sort_order?: number
  }
}

export interface SocialLinks {
  facebook?: string
  instagram?: string
  linkedin?: string
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings'
  metadata: {
    company_name?: string
    tagline?: string
    logo?: CosmicFile
    hero_image?: CosmicFile
    phone?: string
    email?: string
    address?: string
    primary_color?: string
    social_links?: SocialLinks
  }
}