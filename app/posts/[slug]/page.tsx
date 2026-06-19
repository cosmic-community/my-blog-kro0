// app/posts/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost, getMetafieldValue, normalizeTags } from '@/lib/cosmic'

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const featuredImage = post.metadata?.featured_image
  const category = post.metadata?.category
  const author = post.metadata?.author
  const gallery = post.metadata?.gallery || []
  const tags = normalizeTags(post.metadata?.tags)
  const content = getMetafieldValue(post.metadata?.content)
  const title = getMetafieldValue(post.metadata?.title) || post.title

  return (
    <article>
      {/* Hero image */}
      {featuredImage && (
        <div className="aspect-[21/9] max-h-[480px] w-full overflow-hidden bg-gray-100">
          <img
            src={`${featuredImage.imgix_url}?w=2000&h=857&fit=crop&auto=format,compress`}
            alt={title}
            width={1000}
            height={428}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          ← Back to all posts
        </Link>

        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="mb-4 inline-flex w-fit items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-100"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}

        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          {title}
        </h1>

        {/* Author */}
        {author && (
          <Link
            href={`/authors/${author.slug}`}
            className="mt-6 flex items-center gap-3"
          >
            {author.metadata?.avatar && (
              <img
                src={`${author.metadata.avatar.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                alt={getMetafieldValue(author.metadata?.name) || author.title}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover"
              />
            )}
            <div>
              <p className="text-sm font-semibold text-gray-900">
                {getMetafieldValue(author.metadata?.name) || author.title}
              </p>
              <p className="text-xs text-gray-500">Author</p>
            </div>
          </Link>
        )}

        {/* Content */}
        {content && (
          <div
            className="prose prose-lg mt-10 max-w-none prose-headings:text-gray-900 prose-a:text-brand-600"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2 border-t border-gray-100 pt-8">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-gray-100 px-3 py-1 text-sm text-gray-600"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Gallery */}
      {gallery.length > 0 && (
        <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Gallery</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {gallery.map((img, index) => (
              <div
                key={index}
                className="aspect-square overflow-hidden rounded-xl bg-gray-100"
              >
                <img
                  src={`${img.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
                  alt={`${title} gallery image ${index + 1}`}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}