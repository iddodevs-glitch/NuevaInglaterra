'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Database } from '@/lib/supabase/types'

type Lesson = Database['public']['Tables']['lessons']['Row']

interface LessonEditFormProps {
  lesson: Lesson
  onSuccess: () => void
  onCancel: () => void
}

export function LessonEditForm({ lesson, onSuccess, onCancel }: LessonEditFormProps) {
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [title, setTitle] = useState(lesson.title)
  const [order, setOrder] = useState(lesson.order)
  const [videoUrl, setVideoUrl] = useState(lesson.video_url || '')
  const [content, setContent] = useState(lesson.content || '')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase
      .from('lessons')
      .update({
        title,
        order: Number(order),
        video_url: videoUrl || null,
        content: content || null,
      })
      .eq('id', lesson.id)

    if (error) {
      alert(error.message)
    } else {
      onSuccess()
    }

    setLoading(false)
  }

  return (
    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Lesson Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="input"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Order
            </label>
            <input
              type="number"
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
              required
              min="1"
              className="input"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Video URL
          </label>
          <input
            type="url"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="input"
            placeholder="https://www.youtube.com/embed/..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Content
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="input"
          />
        </div>

        <div className="flex space-x-2">
          <button type="submit" disabled={loading} className="btn btn-primary flex-1">
            {loading ? 'Saving...' : 'Update Lesson'}
          </button>
          <button type="button" onClick={onCancel} className="btn btn-outline">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

