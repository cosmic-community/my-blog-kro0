import Link from 'next/link'
import { getAuthors, getMetafieldValue } from '@/lib/cosmic'

export default async function AuthorsPage() {
  const authors = await getAuthors()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
          Authors
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Meet the creative minds behind the posts.
        </p>
      </div>

      {authors.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 py-16 text-center">
          <p className="text-gray-500">No authors found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => (
            <Link
              key={author.id}
              href={`/authors/${author.slug}`}
              className="group flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              {author.metadata?.avatar ? (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                  alt={getMetafieldValue(author.metadata?.name) || author.title}
                  width={80}
                  height={80}
                  className="h-20 w-20 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-2xl font-bold text-brand-700">
                  {(getMetafieldValue(author.metadata?.name) || author.title)
                    .charAt(0)
                    .toUpperCase()}
                </div>
              )}
              <h2 className="mt-4 text-lg font-bold text-gray-900 transition-colors group-hover:text-brand-600">
                {getMetafieldValue(author.metadata?.name) || author.title}
              </h2>
              {author.metadata?.bio && (
                <p className="mt-2 text-sm text-gray-600 line-clamp-3">
                  {getMetafieldValue(author.metadata?.bio)}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}