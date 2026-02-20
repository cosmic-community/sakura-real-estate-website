import type { CosmicFile } from '@/types'

interface HeroProps {
  heading?: string
  subheading?: string
  image?: CosmicFile
}

export default function Hero({ heading, subheading, image }: HeroProps) {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Sakura Real Estate
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-gray-900 lg:text-5xl">
          {heading || 'Your Trusted Partner in Japanese Real Estate'}
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          {subheading || 'Explore premium properties with a multilingual team.'}
        </p>
      </div>
      {image && (
        <div className="overflow-hidden rounded-2xl shadow-lg">
          <img
            src={`${image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
            alt={heading || 'Sakura Real Estate'}
            width={600}
            height={400}
            className="h-full w-full object-cover"
          />
        </div>
      )}
    </section>
  )
}