import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/Navbar'

export default async function CourseDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Get course
  const { data: course } = await supabase
    .from('courses')
    .select('*')
    .eq('slug', params.slug)
    .single()

  if (!course) {
    notFound()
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

  // Check if user is enrolled
  let isEnrolled = false
  if (user) {
    const { data: enrollment } = await supabase
      .from('enrollments')
      .select('*')
      .eq('user_id', user.id)
      .eq('course_id', course.id)
      .eq('status', 'active')
      .single()

    isEnrolled = !!enrollment
  }

  // Sort lessons within each module
  const modulesWithSortedLessons = modules?.map((module) => ({
    ...module,
    lessons: module.lessons.sort((a: any, b: any) => a.order - b.order),
  }))

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{course.title}</h1>
          <p className="text-lg text-gray-600 mb-6">{course.description}</p>
          
          {user ? (
            isEnrolled ? (
              <Link
                href={`/dashboard/courses/${course.slug}`}
                className="btn btn-primary inline-block"
              >
                Continue Learning
              </Link>
            ) : (
              <form action="/api/enroll" method="POST">
                <input type="hidden" name="course_id" value={course.id} />
                <button type="submit" className="btn btn-primary">
                  Enroll Now
                </button>
              </form>
            )
          ) : (
            <Link href="/login" className="btn btn-primary inline-block">
              Login to Enroll
            </Link>
          )}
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
                    <li key={lesson.id} className="flex items-center text-gray-700">
                      <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-sm mr-3">
                        {lesson.order}
                      </span>
                      {isEnrolled ? (
                        <Link
                          href={`/dashboard/courses/${course.slug}/lessons/${lesson.id}`}
                          className="hover:text-blue-600"
                        >
                          {lesson.title}
                        </Link>
                      ) : (
                        <span>{lesson.title}</span>
                      )}
                      {!isEnrolled && lesson.video_url && (
                        <span className="ml-2 text-xs text-gray-500">(Premium)</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

