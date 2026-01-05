'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Database } from '@/lib/supabase/types'

type Lesson = Database['public']['Tables']['lessons']['Row']

interface LessonFormProps {
  moduleId: string
  lesson?: Lesson
  onSuccess: () => void
  onCancel: () => void
}

export function LessonForm({ moduleId, lesson, onSuccess, onCancel }: LessonFormProps) {
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [title, setTitle] = useState(lesson?.title || '')
  const [order, setOrder] = useState(lesson?.order || 1)
  const [videoUrl, setVideoUrl] = useState(lesson?.video_url || '')
  const [content, setContent] = useState(lesson?.content || '')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const lessonData = {
      module_id: moduleId,
      title,
      order: Number(order),
      video_url: videoUrl || null,
      content: content || null,
    }

    if (lesson) {
      const { error } = await supabase
        .from('lessons')
        .update(lessonData)
        .eq('id', lesson.id)

      if (error) {
        alert(error.message)
      } else {
        onSuccess()
      }
    } else {
      const { error } = await supabase
        .from('lessons')
        .insert(lessonData)

      if (error) {
        alert(error.message)
      } else {
        onSuccess()
      }
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="lesson-title" className="block text-sm font-medium text-gray-700 mb-1">
          Lesson Title
        </label>
        <input
          id="lesson-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="input"
        />
      </div>

      <div>
        <label htmlFor="lesson-order" className="block text-sm font-medium text-gray-700 mb-1">
          Order
        </label>
        <input
          id="lesson-order"
          type="number"
          value={order}
          onChange={(e) => setOrder(Number(e.target.value))}
          required
          min="1"
          className="input"
        />
      </div>

      <div>
        <label htmlFor="lesson-video" className="block text-sm font-medium text-gray-700 mb-1">
          Video URL (YouTube, Vimeo, Mux, Cloudflare Stream, etc.)
        </label>
        <input
          id="lesson-video"
          type="url"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          className="input"
          placeholder="https://www.youtube.com/embed/..."
        />
      </div>

      <div>
        <label htmlFor="lesson-content" className="block text-sm font-medium text-gray-700 mb-1">
          Content
        </label>
        <textarea
          id="lesson-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          className="input"
          placeholder="Lesson content, notes, or description..."
        />
      </div>

      <div className="flex space-x-2">
        <button type="submit" disabled={loading} className="btn btn-primary flex-1">
          {loading ? 'Saving...' : lesson ? 'Update Lesson' : 'Create Lesson'}
        </button>
        <button type="button" onClick={onCancel} className="btn btn-outline">
          Cancel
        </button>
      </div>
    </form>
  )
}

