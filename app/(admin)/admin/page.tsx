import Link from 'next/link'

export default function AdminPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/admin/courses" className="card card-hover">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Courses</h2>
          <p className="text-gray-600">Manage courses, modules, and lessons</p>
        </Link>
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Students</h2>
          <p className="text-gray-600">View student progress and enrollments</p>
        </div>
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Analytics</h2>
          <p className="text-gray-600">Course performance and metrics</p>
        </div>
      </div>
    </main>
  )
}

