export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-20 border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-gray-500">
            &copy; {year} My Blog. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            A creative portfolio powered by content.
          </p>
        </div>
      </div>
    </footer>
  )
}