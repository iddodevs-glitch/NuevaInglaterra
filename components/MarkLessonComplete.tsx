'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

interface MarkLessonCompleteProps {
  lessonId: string
  completed: boolean
  courseSlug: string
  nextLessonId?: string
}

export function MarkLessonComplete({
  lessonId,
  completed: initialCompleted,
  courseSlug,
  nextLessonId,
}: MarkLessonCompleteProps) {
  const router = useRouter()
  const supabase = createClient()
  const [completed, setCompleted] = useState(initialCompleted)
  const [loading, setLoading] = useState(false)

  const handleToggle = async () => {
    setLoading(true)

    if (completed) {
      // Unmark as complete
      await supabase
        .from('lesson_progress')
        .delete()
        .eq('lesson_id', lessonId)
    } else {
      // Mark as complete
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        await supabase
          .from('lesson_progress')
          .upsert({
            user_id: user.id,
            lesson_id: lessonId,
            completed: true,
          })
      }
    }

    setCompleted(!completed)
    setLoading(false)
    router.refresh()
  }

  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
      <div>
        <p className="font-medium text-gray-900">
          {completed ? 'Lesson Completed ✓' : 'Mark as Complete'}
        </p>
        {completed && nextLessonId && (
          <p className="text-sm text-gray-600 mt-1">
            Great job! Continue to the next lesson.
          </p>
        )}
      </div>
      <button
        onClick={handleToggle}
        disabled={loading}
        className={`btn ${completed ? 'btn-secondary' : 'btn-primary'}`}
      >
        {loading ? 'Saving...' : completed ? 'Mark Incomplete' : 'Mark Complete'}
      </button>
    </div>
  )
}

