// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getAuthorBySlug, getPostsByAuthor } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="mb-12 text-center">
        {author.metadata?.profile_photo ? (
          <img
            src={`${author.metadata.profile_photo.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
            alt={author.title}
            className="w-32 h-32 rounded-full object-cover mx-auto mb-6"
          />
        ) : (
          <div className="w-32 h-32 rounded-full bg-accent-100 text-accent-600 flex items-center justify-center text-4xl font-bold mx-auto mb-6">
            {author.title.charAt(0)}
          </div>
        )}
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{author.title}</h1>
        {author.metadata?.bio && (
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{author.metadata.bio}</p>
        )}
      </div>

      <div className="border-t border-gray-200 pt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Posts by {author.title}</h2>
        {posts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No posts by this author yet.</p>
        )}
      </div>
    </div>
  )
}