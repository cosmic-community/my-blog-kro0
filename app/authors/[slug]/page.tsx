// app/authors/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAuthor, getPostsByAuthor, getMetafieldValue } from '@/lib/cosmic'
import PostGrid from '@/components/PostGrid'

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const author = await getAuthor(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)
  const name = getMetafieldValue(author.metadata?.name) || author.title

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Link
        href="/authors"
        className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
      >
        ← All authors
      </Link>

      <div className="mb-12 flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left">
        {author.metadata?.avatar ? (
          <img
            src={`${author.metadata.avatar.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
            alt={name}
            width={120}
            height={120}
            className="h-28 w-28 rounded-full object-cover sm:mr-8"
          />
        ) : (
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-brand-100 text-4xl font-bold text-brand-700 sm:mr-8">
            {name.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="mt-6 sm:mt-0">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
            {name}
          </h1>
          {author.metadata?.bio && (
            <p className="mt-4 max-w-2xl text-lg text-gray-600">
              {getMetafieldValue(author.metadata?.bio)}
            </p>
          )}
        </div>
      </div>

      <h2 className="mb-6 text-2xl font-bold text-gray-900">Posts by {name}</h2>
      <PostGrid
        posts={posts}
        emptyMessage={`${name} hasn't published any posts yet.`}
      />
    </div>
  )
}