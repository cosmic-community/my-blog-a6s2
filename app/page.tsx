import Link from 'next/link'
import { getAllPosts, getAllCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import CategoryBadge from '@/components/CategoryBadge'

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getAllPosts(),
    getAllCategories(),
  ])

  const featuredPost = posts[0]
  const remainingPosts = posts.slice(1)

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent-50 via-white to-accent-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <p className="text-accent-600 font-semibold text-sm uppercase tracking-wider mb-4">Welcome to My Blog</p>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
              Stories, ideas & inspiration
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Explore thoughtful articles on design, development, and creative work from our community of writers.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-12 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <CategoryBadge key={cat.id} category={cat} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Post */}
      {featuredPost && (
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured</h2>
          <Link href={`/posts/${featuredPost.slug}`} className="group block">
            <article className="grid md:grid-cols-2 gap-8 items-center bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow">
              {featuredPost.metadata?.featured_image && (
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={`${featuredPost.metadata.featured_image.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-8">
                {featuredPost.metadata?.category && (
                  <span className="inline-block text-xs font-semibold text-accent-700 bg-accent-50 px-3 py-1 rounded-full mb-4">
                    {featuredPost.metadata.category.title}
                  </span>
                )}
                <h3 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-accent-600 transition-colors">
                  {featuredPost.title}
                </h3>
                {featuredPost.metadata?.author && (
                  <div className="flex items-center gap-3 mt-6">
                    {featuredPost.metadata.author.metadata?.profile_photo && (
                      <img
                        src={`${featuredPost.metadata.author.metadata.profile_photo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                        alt={featuredPost.metadata.author.title}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )}
                    <span className="text-sm text-gray-600">
                      By <span className="font-semibold text-gray-900">{featuredPost.metadata.author.title}</span>
                    </span>
                  </div>
                )}
              </div>
            </article>
          </Link>
        </section>
      )}

      {/* Latest Posts */}
      {remainingPosts.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Posts</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {remainingPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {posts.length === 0 && (
        <section className="max-w-6xl mx-auto px-4 py-20 text-center">
          <p className="text-gray-500 text-lg">No posts yet. Check back soon!</p>
        </section>
      )}
    </div>
  )
}