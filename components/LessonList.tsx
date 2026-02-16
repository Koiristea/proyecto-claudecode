'use client'

import { useState } from 'react'
import Button from './ui/Button'

interface Lesson {
  _id: string
  title: string
  content: string
  duration: number
  order: number
}

interface LessonListProps {
  lessons: Lesson[]
  userId?: string
}

export default function LessonList({ lessons, userId = 'user123' }: LessonListProps) {
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set())

  const handleComplete = async (lessonId: string) => {
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          lessonId,
          completed: true,
        }),
      })

      if (res.ok) {
        setCompletedLessons(prev => new Set(prev).add(lessonId))
      }
    } catch (error) {
      console.error('Error al marcar como completada:', error)
    }
  }

  return (
    <div className="space-y-3">
      {lessons.map((lesson, index) => {
        const isCompleted = completedLessons.has(lesson._id)

        return (
          <div
            key={lesson._id}
            className={`flex items-center justify-between p-4 border rounded-lg transition-all duration-200 ${
              isCompleted
                ? 'bg-green-50 border-green-200'
                : 'border-gray-200 hover:bg-gray-50 hover:border-primary-300'
            }`}
          >
            <div className="flex items-center gap-4 flex-1">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                isCompleted
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {isCompleted ? '✓' : index + 1}
              </div>
              <div className="flex-1">
                <h3 className={`font-semibold ${isCompleted ? 'text-gray-700' : 'text-gray-900'}`}>
                  {lesson.title}
                </h3>
                <div className="flex items-center gap-3 mt-1">
                  <p className="text-sm text-gray-500">
                    ⏱️ {lesson.duration} minutos
                  </p>
                  {isCompleted && (
                    <span className="text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded">
                      Completada
                    </span>
                  )}
                </div>
              </div>
            </div>
            <Button
              onClick={() => handleComplete(lesson._id)}
              disabled={isCompleted}
              size="sm"
              variant={isCompleted ? 'success' : 'primary'}
            >
              {isCompleted ? '✓ Hecho' : 'Marcar'}
            </Button>
          </div>
        )
      })}
    </div>
  )
}
