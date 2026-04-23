import Link from 'next/link'
import { getAllAuthors } from '@/lib/cosmic'

export const metadata = {
  title: 'Authors - My Blog',
}

export default async function AuthorsPage() {
  const authors = await getAllAuthors()

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Authors</h1>
        <p className="text-xl text-gray-600">Meet the writers behind the posts</p>
      </div>

      {authors.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {authors.map((author) => (
            <Link
              key={author.id}
              href={`/authors/${author.slug}`}
              className="group p-6 bg-white border border-gray-200 rounded-2xl hover:border-accent-500 hover:shadow-lg transition-all text-center"
            >
              {author.metadata?.profile_photo ? (
                <img
                  src={`${author.metadata.profile_photo.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                  alt={author.title}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-accent-100 text-accent-600 flex items-center justify-center text-3xl font-bold mx-auto mb-4">
                  {author.title.charAt(0)}
                </div>
              )}
              <h2 className="text-xl font-bold text-gray-900 group-hover:text-accent-600 transition-colors">
                {author.title}
              </h2>
              {author.metadata?.bio && (
                <p className="text-gray-600 text-sm mt-2 line-clamp-3">{author.metadata.bio}</p>
              )}
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No authors available.</p>
      )}
    </div>
  )
}