import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { requireAuth } from '@/lib/auth'
import { VideoPlayer } from '@/components/VideoPlayer'
import { MarkLessonComplete } from '@/components/MarkLessonComplete'

export default async function LessonPage({
  params,
}: {
  params: { slug: string; lessonId: string }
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
    notFound()
  }

  // Get lesson
  const { data: lesson } = await supabase
    .from('lessons')
    .select(`
      *,
      modules!inner (
        id,
        title,
        course_id,
        courses!inner (id, slug)
      )
    `)
    .eq('id', params.lessonId)
    .single()

  if (!lesson || (lesson.modules as any).courses.slug !== params.slug) {
    notFound()
  }

  // Get all lessons in the course for navigation
  const { data: modules } = await supabase
    .from('modules')
    .select(`
      *,
      lessons (*)
    `)
    .eq('course_id', course.id)
    .order('order', { ascending: true })

  const allLessons = modules?.flatMap((module) =>
    module.lessons.map((l: any) => ({ ...l, moduleTitle: module.title }))
  ).sort((a: any, b: any) => {
    const moduleA = modules?.find((m) => m.id === a.module_id)
    const moduleB = modules?.find((m) => m.id === b.module_id)
    if (moduleA?.order !== moduleB?.order) {
      return (moduleA?.order || 0) - (moduleB?.order || 0)
    }
    return a.order - b.order
  }) || []

  const currentIndex = allLessons.findIndex((l: any) => l.id === params.lessonId)
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null

  // Get progress
  const { data: progress } = await supabase
    .from('lesson_progress')
    .select('completed')
    .eq('user_id', user.id)
    .eq('lesson_id', params.lessonId)
    .single()

  const isCompleted = progress?.completed || false

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-4">
        <Link
          href={`/dashboard/courses/${params.slug}`}
          className="text-blue-600 hover:text-blue-700"
        >
          ← Back to Course
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
        <div className="mb-4">
          <span className="text-sm text-gray-500">{(lesson.modules as any).title}</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{lesson.title}</h1>
        
        {lesson.video_url && (
          <div className="mb-8">
            <VideoPlayer url={lesson.video_url} title={lesson.title} />
          </div>
        )}

        {lesson.content && (
          <div className="prose max-w-none mb-6">
            <div className="whitespace-pre-wrap text-gray-700">{lesson.content}</div>
          </div>
        )}

        <MarkLessonComplete
          lessonId={params.lessonId}
          completed={isCompleted}
          courseSlug={params.slug}
          nextLessonId={nextLesson?.id}
        />
      </div>

      <div className="flex justify-between">
        {prevLesson ? (
          <Link
            href={`/dashboard/courses/${params.slug}/lessons/${prevLesson.id}`}
            className="btn btn-outline"
          >
            ← Previous Lesson
          </Link>
        ) : (
          <div />
        )}
        
        {nextLesson ? (
          <Link
            href={`/dashboard/courses/${params.slug}/lessons/${nextLesson.id}`}
            className="btn btn-primary"
          >
            Next Lesson →
          </Link>
        ) : (
          <Link
            href={`/dashboard/courses/${params.slug}`}
            className="btn btn-primary"
          >
            Back to Course
          </Link>
        )}
      </div>
    </main>
  )
}

