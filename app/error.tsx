'use client'

import { useEffect } from 'react'

export default function ErrorPage({ error }: { error: Error }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold text-gray-900">Something went wrong</h1>
      <p className="mt-4 text-gray-600">
        Please try again later or return to the homepage.
      </p>
    </div>
  )
}