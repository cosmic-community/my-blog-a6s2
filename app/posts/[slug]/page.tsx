// app/posts/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostBySlug } from '@/lib/cosmic'

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const author = post.metadata?.author
  const category = post.metadata?.category
  const content = post.metadata?.content || ''
  const tags = post.metadata?.tags || ''

  return (
    <article className="max-w-4xl mx-auto px-4 py-16">
      {/* Header */}
      <header className="mb-12">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="inline-block text-sm font-semibold text-accent-700 bg-accent-50 px-3 py-1 rounded-full mb-6 hover:bg-accent-100 transition-colors"
          >
            {category.title}
          </Link>
        )}
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
          {post.title}
        </h1>
        {author && (
          <Link href={`/authors/${author.slug}`} className="inline-flex items-center gap-3 group">
            {author.metadata?.profile_photo && (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=100&h=100&fit=crop&auto=format,compress`}
                alt={author.title}
                className="w-12 h-12 rounded-full object-cover"
              />
            )}
            <div>
              <p className="font-semibold text-gray-900 group-hover:text-accent-600 transition-colors">
                {author.title}
              </p>
              <p className="text-sm text-gray-500">
                {new Date(post.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </Link>
        )}
      </header>

      {/* Featured Image */}
      {post.metadata?.featured_image && (
        <div className="mb-12 rounded-2xl overflow-hidden">
          <img
            src={`${post.metadata.featured_image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-auto"
          />
        </div>
      )}

      {/* Content */}
      {content && (
        <div
          className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-accent-600"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}

      {/* Tags */}
      {tags && (
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            {tags.split(',').map((tag, i) => (
              <span
                key={i}
                className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
              >
                #{tag.trim()}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Author Bio */}
      {author && author.metadata?.bio && (
        <div className="mt-16 p-8 bg-gray-50 rounded-2xl">
          <div className="flex items-start gap-4">
            {author.metadata?.profile_photo && (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                alt={author.title}
                className="w-20 h-20 rounded-full object-cover flex-shrink-0"
              />
            )}
            <div>
              <p className="text-sm text-gray-500 mb-1">Written by</p>
              <Link
                href={`/authors/${author.slug}`}
                className="text-xl font-bold text-gray-900 hover:text-accent-600 transition-colors"
              >
                {author.title}
              </Link>
              <p className="text-gray-600 mt-2">{author.metadata.bio}</p>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}