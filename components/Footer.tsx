import type { SiteSettings } from '@/types'
import ContactCard from '@/components/ContactCard'

interface FooterProps {
  siteSettings: SiteSettings | null
}

export default function Footer({ siteSettings }: FooterProps) {
  const companyName = siteSettings?.metadata?.company_name || 'Sakura Real Estate'
  const socialLinks = siteSettings?.metadata?.social_links

  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{companyName}</h2>
          <p className="mt-3 text-sm text-gray-600">
            Your trusted partner for residential, commercial, and investment properties in Japan.
          </p>
          {socialLinks && (
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
              {socialLinks.facebook && (
                <a href={socialLinks.facebook} className="hover:text-gray-900">
                  Facebook
                </a>
              )}
              {socialLinks.instagram && (
                <a href={socialLinks.instagram} className="hover:text-gray-900">
                  Instagram
                </a>
              )}
              {socialLinks.linkedin && (
                <a href={socialLinks.linkedin} className="hover:text-gray-900">
                  LinkedIn
                </a>
              )}
            </div>
          )}
        </div>
        <ContactCard
          phone={siteSettings?.metadata?.phone}
          email={siteSettings?.metadata?.email}
          address={siteSettings?.metadata?.address}
        />
      </div>
    </footer>
  )
}