import Link from 'next/link'
import { Post } from '@/types'

export default function PostCard({ post }: { post: Post }) {
  const author = post.metadata?.author
  const category = post.metadata?.category
  const featuredImage = post.metadata?.featured_image

  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <article className="h-full flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1">
        {featuredImage && (
          <div className="aspect-[16/10] overflow-hidden bg-gray-100">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="p-6 flex-1 flex flex-col">
          {category && (
            <span className="inline-block self-start text-xs font-semibold text-accent-700 bg-accent-50 px-3 py-1 rounded-full mb-3">
              {category.title}
            </span>
          )}
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-accent-600 transition-colors line-clamp-2">
            {post.title}
          </h3>
          {author && (
            <div className="flex items-center gap-2 mt-auto pt-4">
              {author.metadata?.profile_photo && (
                <img
                  src={`${author.metadata.profile_photo.imgix_url}?w=60&h=60&fit=crop&auto=format,compress`}
                  alt={author.title}
                  className="w-8 h-8 rounded-full object-cover"
                />
              )}
              <div className="text-sm">
                <p className="font-medium text-gray-900">{author.title}</p>
                <p className="text-gray-500 text-xs">
                  {new Date(post.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              </div>
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}