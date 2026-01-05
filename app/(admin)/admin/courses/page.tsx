import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { CourseListAdmin } from '@/components/CourseListAdmin'

export default async function AdminCoursesPage() {
  const supabase = await createClient()

  const { data: courses } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Courses</h1>
        <Link href="/admin/courses/new" className="btn btn-primary">
          Create Course
        </Link>
      </div>

      <CourseListAdmin courses={courses || []} />
    </main>
  )
}

