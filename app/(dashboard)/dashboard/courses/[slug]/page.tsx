import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { requireAuth } from '@/lib/auth'

export default async function CourseDashboardPage({
  params,
}: {
  params: { slug: string }
}) {
  const user = await requireAuth()
  const supabase = await createClient()

  // Get course
  const { data: course } = await supabase
    .from('courses')
    .select('*')
    .eq('slug', params.slug)
    .single()

  if (!course) {
    notFound()
  }

  // Check enrollment
  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('*')
    .eq('user_id', user.id)
    .eq('course_id', course.id)
    .eq('status', 'active')
    .single()

  if (!enrollment) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <p className="text-gray-600 mb-4">You are not enrolled in this course.</p>
          <Link href={`/courses/${params.slug}`} className="btn btn-primary">
            Enroll Now
          </Link>
        </div>
      </main>
    )
  }

  // Get modules with lessons
  const { data: modules } = await supabase
    .from('modules')
    .select(`
      *,
      lessons (*)
    `)
    .eq('course_id', course.id)
    .order('order', { ascending: true })

  // Get progress for all lessons
  const lessonIds = modules?.flatMap((module) => module.lessons.map((l: any) => l.id)) || []
  const { data: progressData } = await supabase
    .from('lesson_progress')
    .select('lesson_id, completed')
    .eq('user_id', user.id)
    .in('lesson_id', lessonIds)

  const progressMap = new Map(
    progressData?.map((p) => [p.lesson_id, p.completed]) || []
  )

  // Sort lessons within each module
  const modulesWithSortedLessons = modules?.map((module) => ({
    ...module,
    lessons: module.lessons
      .sort((a: any, b: any) => a.order - b.order)
      .map((lesson: any) => ({
        ...lesson,
        completed: progressMap.get(lesson.id) || false,
      })),
  }))

  // Calculate overall progress
  const totalLessons = lessonIds.length
  const completedLessons = progressData?.filter((p) => p.completed).length || 0
  const progress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{course.title}</h1>
        <p className="text-lg text-gray-600 mb-6">{course.description}</p>
        
        <div className="mt-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Course Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Content</h2>
        <div className="space-y-8">
          {modulesWithSortedLessons?.map((module) => (
            <div key={module.id}>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {module.title}
              </h3>
              <ul className="space-y-2">
                {module.lessons.map((lesson: any) => (
                  <li key={lesson.id}>
                    <Link
                      href={`/dashboard/courses/${course.slug}/lessons/${lesson.id}`}
                      className={`flex items-center p-3 rounded-lg transition-colors ${
                        lesson.completed
                          ? 'bg-green-50 hover:bg-green-100'
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-sm font-medium mr-3 border-2 border-gray-300">
                        {lesson.order}
                      </span>
                      <span className="flex-1 text-gray-900">{lesson.title}</span>
                      {lesson.completed && (
                        <span className="text-green-600 font-medium">✓ Completed</span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

