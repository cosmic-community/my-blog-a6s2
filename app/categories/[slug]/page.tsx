// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getPostsByCategory } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="mb-12">
        <p className="text-accent-600 font-semibold text-sm uppercase tracking-wider mb-2">Category</p>
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">{category.title}</h1>
        {category.metadata?.description && (
          <p className="text-xl text-gray-600 max-w-3xl">{category.metadata.description}</p>
        )}
      </div>

      {posts.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No posts in this category yet.</p>
      )}
    </div>
  )
}