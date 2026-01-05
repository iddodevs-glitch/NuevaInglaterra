import { createClient } from '@/lib/supabase/server'
import { CourseCard } from '@/components/CourseCard'
import Link from 'next/link'

async function getEnrolledCourses(userId: string) {
  const supabase = await createClient()

  const { data: enrollments } = await supabase
    .from('enrollments')
    .select(`
      course_id,
      courses (*)
    `)
    .eq('user_id', userId)
    .eq('status', 'active')

  if (!enrollments) return []

  // Calculate progress for each course
  const coursesWithProgress = await Promise.all(
    enrollments.map(async (enrollment: any) => {
      const course = enrollment.courses

      // Get all lessons in the course
      const { data: modules } = await supabase
        .from('modules')
        .select(`
          id,
          lessons (id)
        `)
        .eq('course_id', course.id)

      const totalLessons = modules?.reduce((acc, module) => acc + module.lessons.length, 0) || 0

      if (totalLessons === 0) {
        return { ...course, progress: 0 }
      }

      // Get completed lessons
      const lessonIds = modules?.flatMap((module) => module.lessons.map((l: any) => l.id)) || []
      const { count } = await supabase
        .from('lesson_progress')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('completed', true)
        .in('lesson_id', lessonIds)

      const progress = ((count || 0) / totalLessons) * 100

      return { ...course, progress }
    })
  )

  return coursesWithProgress
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return null
  }

  const enrolledCourses = await getEnrolledCourses(user.id)

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Courses</h1>
        <p className="text-gray-600">Continue your learning journey</p>
      </div>

      {enrolledCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrolledCourses.map((course: any) => (
            <CourseCard
              key={course.id}
              course={course}
              progress={course.progress}
              enrolled
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <p className="text-gray-600 mb-4">You haven't enrolled in any courses yet.</p>
          <Link href="/courses" className="btn btn-primary">
            Browse Courses
          </Link>
        </div>
      )}
    </main>
  )
}

