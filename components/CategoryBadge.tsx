import Link from 'next/link'
import { Category } from '@/types'

export default function CategoryBadge({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="inline-block px-5 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-accent-500 hover:text-accent-600 hover:bg-accent-50 transition-all"
    >
      {category.title}
    </Link>
  )
}