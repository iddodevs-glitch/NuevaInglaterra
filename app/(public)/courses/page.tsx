import { createClient } from '@/lib/supabase/server'
import { CourseCard } from '@/components/CourseCard'
import { Navbar } from '@/components/Navbar'

export default async function CoursesPage() {
  const supabase = await createClient()

  const { data: courses } = await supabase
    .from('courses')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">All Courses</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses?.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
        {courses?.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No courses available yet.</p>
          </div>
        )}
      </main>
    </div>
  )
}

