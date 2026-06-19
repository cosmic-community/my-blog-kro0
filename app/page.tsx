import Link from 'next/link'
import { getPosts } from '@/lib/cosmic'
import PostGrid from '@/components/PostGrid'
import PostCard from '@/components/PostCard'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function HomePage() {
  const posts = await getPosts()
  const featured = posts[0]
  const rest = posts.slice(1)

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-50 via-white to-white">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <span className="inline-flex items-center rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700">
            Creative Portfolio
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Stories, ideas, and inspiration from My Blog
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            Explore curated posts, discover talented authors, and browse content
            organized by category.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href="/categories"
              className="rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Browse Categories
            </Link>
            <Link
              href="/authors"
              className="rounded-lg border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
            >
              Meet the Authors
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        {/* Featured post */}
        {featured && (
          <section className="mb-16">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Featured Post</h2>
            <Link
              href={`/posts/${featured.slug}`}
              className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-lg lg:grid-cols-2"
            >
              {featured.metadata?.featured_image && (
                <div className="aspect-[16/10] overflow-hidden bg-gray-100 lg:aspect-auto">
                  <img
                    src={`${featured.metadata.featured_image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                    alt={getMetafieldValue(featured.metadata?.title) || featured.title}
                    width={600}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-col justify-center p-8 lg:p-12">
                {featured.metadata?.category && (
                  <span className="mb-4 inline-flex w-fit items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                    {getMetafieldValue(featured.metadata.category.metadata?.name) ||
                      featured.metadata.category.title}
                  </span>
                )}
                <h3 className="text-2xl font-bold text-gray-900 transition-colors group-hover:text-brand-600 sm:text-3xl">
                  {getMetafieldValue(featured.metadata?.title) || featured.title}
                </h3>
                {featured.metadata?.author && (
                  <div className="mt-6 flex items-center gap-3">
                    {featured.metadata.author.metadata?.avatar && (
                      <img
                        src={`${featured.metadata.author.metadata.avatar.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                        alt={
                          getMetafieldValue(featured.metadata.author.metadata?.name) ||
                          featured.metadata.author.title
                        }
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    )}
                    <span className="text-sm font-medium text-gray-700">
                      {getMetafieldValue(featured.metadata.author.metadata?.name) ||
                        featured.metadata.author.title}
                    </span>
                  </div>
                )}
              </div>
            </Link>
          </section>
        )}

        {/* Latest posts */}
        <section>
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Latest Posts</h2>
          <PostGrid
            posts={rest.length > 0 ? rest : posts}
            emptyMessage="No posts have been published yet. Add some in your Cosmic dashboard!"
          />
        </section>
      </div>
    </div>
  )
}