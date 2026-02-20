import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start justify-center px-6 py-16">
      <h1 className="text-3xl font-semibold text-gray-900">Page not found</h1>
      <p className="mt-4 text-gray-600">
        The page you’re looking for doesn’t exist. Return to the homepage.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
      >
        Go to Home
      </Link>
    </div>
  )
}