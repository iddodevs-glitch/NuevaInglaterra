'use client'

import { useState } from 'react'
import { ModuleForm } from './ModuleForm'
import { LessonForm } from './LessonForm'
import { LessonEditForm } from './LessonEditForm'
import { Database } from '@/lib/supabase/types'

type Module = Database['public']['Tables']['modules']['Row'] & {
  lessons: Database['public']['Tables']['lessons']['Row'][]
}

interface ModuleListAdminProps {
  courseId: string
  modules: Module[]
}

export function ModuleListAdmin({ courseId, modules: initialModules }: ModuleListAdminProps) {
  const [modules] = useState(initialModules)
  const [editingModule, setEditingModule] = useState<string | null>(null)
  const [addingLessonToModule, setAddingLessonToModule] = useState<string | null>(null)
  const [editingLesson, setEditingLesson] = useState<string | null>(null)
  const [showModuleForm, setShowModuleForm] = useState(false)

  const sortedModules = [...modules].sort((a, b) => a.order - b.order)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-900">Modules & Lessons</h2>
        <button
          onClick={() => setShowModuleForm(true)}
          className="btn btn-primary"
        >
          Add Module
        </button>
      </div>

      {showModuleForm && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <ModuleForm
            courseId={courseId}
            onSuccess={() => {
              setShowModuleForm(false)
              window.location.reload()
            }}
            onCancel={() => setShowModuleForm(false)}
          />
        </div>
      )}

      {sortedModules.map((module) => {
        const sortedLessons = [...module.lessons].sort((a, b) => a.order - b.order)
        return (
          <div key={module.id} className="bg-white rounded-lg shadow-sm p-6">
            {editingModule === module.id ? (
              <ModuleForm
                courseId={courseId}
                module={module}
                onSuccess={() => {
                  setEditingModule(null)
                  window.location.reload()
                }}
                onCancel={() => setEditingModule(null)}
              />
            ) : (
              <>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{module.title}</h3>
                    <p className="text-sm text-gray-500">Order: {module.order}</p>
                  </div>
                  <div className="space-x-2">
                    <button
                      onClick={() => setEditingModule(module.id)}
                      className="btn btn-outline text-sm"
                    >
                      Edit Module
                    </button>
                    <button
                      onClick={() => setAddingLessonToModule(module.id)}
                      className="btn btn-primary text-sm"
                    >
                      Add Lesson
                    </button>
                  </div>
                </div>

                {addingLessonToModule === module.id && (
                  <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                    <LessonForm
                      moduleId={module.id}
                      onSuccess={() => {
                        setAddingLessonToModule(null)
                        window.location.reload()
                      }}
                      onCancel={() => setAddingLessonToModule(null)}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  {sortedLessons.map((lesson) => (
                    <div key={lesson.id}>
                      {editingLesson === lesson.id ? (
                        <LessonEditForm
                          lesson={lesson}
                          onSuccess={() => {
                            setEditingLesson(null)
                            window.location.reload()
                          }}
                          onCancel={() => setEditingLesson(null)}
                        />
                      ) : (
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <span className="font-medium text-gray-900">{lesson.title}</span>
                            <span className="ml-2 text-sm text-gray-500">(Order: {lesson.order})</span>
                            {lesson.video_url && (
                              <span className="ml-2 text-xs text-blue-600">Has Video</span>
                            )}
                          </div>
                          <button
                            onClick={() => setEditingLesson(lesson.id)}
                            className="btn btn-outline text-sm"
                          >
                            Edit
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                  {sortedLessons.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No lessons yet. Add your first lesson.
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        )
      })}

      {modules.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <p className="text-gray-500 mb-4">No modules yet. Create your first module.</p>
        </div>
      )}
    </div>
  )
}

