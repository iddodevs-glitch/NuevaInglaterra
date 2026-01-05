import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { CourseForm } from '@/components/CourseForm'
import { ModuleListAdmin } from '@/components/ModuleListAdmin'

export default async function EditCoursePage({
  params,
}: {
  params: { id: string }
}) {
  const supabase = await createClient()

  const { data: course } = await supabase
    .from('courses')
    .select('*')
    .eq('id', params.id)
    .single()

  if (!course) {
    notFound()
  }

  const { data: modules } = await supabase
    .from('modules')
    .select(`
      *,
      lessons (*)
    `)
    .eq('course_id', params.id)
    .order('order', { ascending: true })

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6">
        <Link href="/admin/courses" className="text-blue-600 hover:text-blue-700">
          ← Back to Courses
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Course Details</h2>
            <CourseForm course={course} />
          </div>
        </div>

        <div className="lg:col-span-2">
          <ModuleListAdmin courseId={params.id} modules={modules || []} />
        </div>
      </div>
    </main>
  )
}

