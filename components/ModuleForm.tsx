'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Database } from '@/lib/supabase/types'

type Module = Database['public']['Tables']['modules']['Row']

interface ModuleFormProps {
  courseId: string
  module?: Module
  onSuccess: () => void
  onCancel: () => void
}

export function ModuleForm({ courseId, module, onSuccess, onCancel }: ModuleFormProps) {
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [title, setTitle] = useState(module?.title || '')
  const [order, setOrder] = useState(module?.order || 1)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const moduleData = {
      course_id: courseId,
      title,
      order: Number(order),
    }

    if (module) {
      const { error } = await supabase
        .from('modules')
        .update(moduleData)
        .eq('id', module.id)

      if (error) {
        alert(error.message)
      } else {
        onSuccess()
      }
    } else {
      const { error } = await supabase
        .from('modules')
        .insert(moduleData)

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
        <label htmlFor="module-title" className="block text-sm font-medium text-gray-700 mb-1">
          Module Title
        </label>
        <input
          id="module-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="input"
        />
      </div>

      <div>
        <label htmlFor="module-order" className="block text-sm font-medium text-gray-700 mb-1">
          Order
        </label>
        <input
          id="module-order"
          type="number"
          value={order}
          onChange={(e) => setOrder(Number(e.target.value))}
          required
          min="1"
          className="input"
        />
      </div>

      <div className="flex space-x-2">
        <button type="submit" disabled={loading} className="btn btn-primary flex-1">
          {loading ? 'Saving...' : module ? 'Update Module' : 'Create Module'}
        </button>
        <button type="button" onClick={onCancel} className="btn btn-outline">
          Cancel
        </button>
      </div>
    </form>
  )
}

