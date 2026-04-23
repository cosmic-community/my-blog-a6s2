export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} My Blog. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Crafted with care for creative minds
          </p>
        </div>
      </div>
    </footer>
  )
}