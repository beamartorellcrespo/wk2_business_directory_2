import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* NAVBAR */}
      <nav className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-lg text-gray-900">
            Business Directory
          </h1>

          <div className="flex gap-6 text-sm font-medium">
            <Link href="/" className="text-gray-600 hover:text-blue-600">
              Home
            </Link>
            <Link href="/about" className="text-blue-600">
              About
            </Link>
          </div>
        </div>
      </nav>

      {/* CONTENT */}
      <div className="max-w-4xl mx-auto py-14 px-6">

        {/* HERO */}
        <section className="text-center mb-14">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Our Mission: Digital Connection
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed">
            In an increasingly digital world, the personal touch of a business
            card often gets lost. Our directory bridges that gap by connecting
            local professionals in one simple, accessible platform.
          </p>
        </section>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* PURPOSE */}
          <section className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
            <h2 className="text-2xl font-bold text-blue-700 mb-3">
              The Purpose
            </h2>

            <p className="text-gray-600 leading-relaxed">
              This platform serves as a community hub where local services are
              easily discoverable. Whether you are looking for a CPA, Web
              Developer, or Fitness Instructor, we aim to foster genuine local
              partnerships and professional growth.
            </p>
          </section>

          {/* TECH STACK */}
          <section className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Tech Stack
            </h2>

            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Next.js 14 (App Router)
              </li>

              <li className="flex items-center">
                <span className="w-2 h-2 bg-teal-500 rounded-full mr-2"></span>
                Tailwind CSS
              </li>

              <li className="flex items-center">
                <span className="w-2 h-2 bg-black rounded-full mr-2"></span>
                TypeScript
              </li>

              <li className="flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                Procedural Person Generator
              </li>
            </ul>
          </section>

        </div>

        {/* FOOTER */}
        <footer className="mt-16 pt-8 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-500 italic">
            Developed for CIS-107: Web Database Development at Diablo Valley College.
          </p>
        </footer>

      </div>
    </div>
  );
}