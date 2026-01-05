import { CourseForm } from '@/components/CourseForm'

export default function NewCoursePage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Create New Course</h1>
      <CourseForm />
    </main>
  )
}

