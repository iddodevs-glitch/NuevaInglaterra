import Link from 'next/link'
import { Database } from '@/lib/supabase/types'

type Course = Database['public']['Tables']['courses']['Row']

interface CourseCardProps {
  course: Course
  progress?: number
  enrolled?: boolean
}

export function CourseCard({ course, progress, enrolled }: CourseCardProps) {
  return (
    <Link
      href={enrolled ? `/dashboard/courses/${course.slug}` : `/courses/${course.slug}`}
      className="card card-hover block"
    >
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        {course.title}
      </h3>
      <p className="text-gray-600 mb-4 line-clamp-3">
        {course.description}
      </p>
      {progress !== undefined && (
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
      {enrolled && !progress && (
        <span className="inline-block mt-2 text-sm text-blue-600 font-medium">
          Continue Learning →
        </span>
      )}
    </Link>
  )
}

