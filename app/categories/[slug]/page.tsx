// app/categories/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCategory, getPostsByCategory, getMetafieldValue } from '@/lib/cosmic'
import PostGrid from '@/components/PostGrid'

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Link
        href="/categories"
        className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
      >
        ← All categories
      </Link>

      <div className="mb-12">
        <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          Category
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900">
          {getMetafieldValue(category.metadata?.name) || category.title}
        </h1>
        {category.metadata?.description && (
          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            {getMetafieldValue(category.metadata?.description)}
          </p>
        )}
      </div>

      <PostGrid
        posts={posts}
        emptyMessage="No posts in this category yet."
      />
    </div>
  )
}