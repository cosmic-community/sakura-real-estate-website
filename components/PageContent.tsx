import { marked } from 'marked'

interface PageContentProps {
  content?: string
}

export default function PageContent({ content }: PageContentProps) {
  if (!content) {
    return (
      <div className="mx-auto max-w-4xl px-6 pb-16">
        <p className="text-gray-600">No additional content available.</p>
      </div>
    )
  }

  const html = marked.parse(content)

  return (
    <section className="mx-auto max-w-4xl px-6 pb-16">
      <div
        className="prose prose-gray max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  )
}