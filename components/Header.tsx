import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-extrabold text-gray-900 hover:text-accent-600 transition-colors">
          My Blog
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-accent-600 transition-colors">
            Home
          </Link>
          <Link href="/posts" className="text-sm font-medium text-gray-700 hover:text-accent-600 transition-colors">
            Posts
          </Link>
          <Link href="/categories" className="text-sm font-medium text-gray-700 hover:text-accent-600 transition-colors">
            Categories
          </Link>
          <Link href="/authors" className="text-sm font-medium text-gray-700 hover:text-accent-600 transition-colors">
            Authors
          </Link>
        </nav>
      </div>
    </header>
  )
}