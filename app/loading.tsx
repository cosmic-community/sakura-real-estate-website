export default function Loading() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="h-6 w-40 animate-pulse rounded bg-gray-200" />
      <div className="mt-6 h-4 w-full animate-pulse rounded bg-gray-200" />
      <div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-gray-200" />
    </div>
  )
}