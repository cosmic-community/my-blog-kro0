import Link from 'next/link'
import { getCategories, getMetafieldValue } from '@/lib/cosmic'

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
          Categories
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Browse posts organized by topic.
        </p>
      </div>

      {categories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 py-16 text-center">
          <p className="text-gray-500">No categories found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <h2 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-brand-600">
                {getMetafieldValue(category.metadata?.name) || category.title}
              </h2>
              {category.metadata?.description && (
                <p className="mt-3 text-sm text-gray-600 line-clamp-3">
                  {getMetafieldValue(category.metadata?.description)}
                </p>
              )}
              <span className="mt-4 inline-flex items-center text-sm font-semibold text-brand-600">
                View posts →
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}