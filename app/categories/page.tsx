import Link from 'next/link'
import { getAllCategories } from '@/lib/cosmic'

export const metadata = {
  title: 'Categories - My Blog',
}

export default async function CategoriesPage() {
  const categories = await getAllCategories()

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Categories</h1>
        <p className="text-xl text-gray-600">Explore posts by category</p>
      </div>

      {categories.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group p-8 bg-white border border-gray-200 rounded-2xl hover:border-accent-500 hover:shadow-lg transition-all"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-accent-600 transition-colors">
                {category.title}
              </h2>
              {category.metadata?.description && (
                <p className="text-gray-600">{category.metadata.description}</p>
              )}
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No categories available.</p>
      )}
    </div>
  )
}