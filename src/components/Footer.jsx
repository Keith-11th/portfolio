function Footer() {
  return (
    <footer className="py-8 bg-gray-950/70 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">
        <p>
          &copy; {new Date().getFullYear()} Keith Douglas Kirabo. All rights
          reserved.
        </p>
        <p className="mt-1">Built with React, Vite and Tailwind CSS.</p>
      </div>
    </footer>
  )
}

export default Footer