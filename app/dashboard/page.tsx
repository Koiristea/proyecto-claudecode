'use client'

import { useEffect, useState } from 'react'
import StatsCard from '@/components/StatsCard'
import ProgressBar from '@/components/ProgressBar'

interface CourseProgress {
  id: string
  title: string
  completed: number
  total: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState({
    coursesInProgress: 0,
    coursesCompleted: 0,
    totalLessons: 0,
    completedLessons: 0,
  })

  const [courses, setCourses] = useState<CourseProgress[]>([])

  useEffect(() => {
    setStats({
      coursesInProgress: 2,
      coursesCompleted: 1,
      totalLessons: 15,
      completedLessons: 8,
    })

    setCourses([
      { id: '1', title: 'React Avanzado', completed: 5, total: 8 },
      { id: '2', title: 'TypeScript Completo', completed: 3, total: 7 },
    ])
  }, [])

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-3 text-gray-900">Mi Dashboard</h1>
        <p className="text-lg text-gray-600">Bienvenido de nuevo, aquí está tu progreso</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Cursos en progreso"
          value={stats.coursesInProgress}
          color="blue"
        />
        <StatsCard
          title="Cursos completados"
          value={stats.coursesCompleted}
          color="green"
        />
        <StatsCard
          title="Total lecciones"
          value={stats.totalLessons}
          color="gray"
        />
        <StatsCard
          title="Lecciones completadas"
          value={stats.completedLessons}
          color="purple"
        />
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span>📊</span> Progreso General
        </h2>
        <ProgressBar
          completed={stats.completedLessons}
          total={stats.totalLessons}
          showLabel={true}
        />
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span>📚</span> Mis Cursos
        </h2>
        {courses.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-300 text-5xl mb-3">🎯</div>
            <p className="text-gray-500">Aún no tienes cursos en progreso</p>
          </div>
        ) : (
          <div className="space-y-4">
            {courses.map((course) => (
              <div
                key={course.id}
                className="border border-gray-200 rounded-lg p-5 hover:shadow-md hover:border-primary-300 transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-lg text-gray-900">{course.title}</h3>
                  <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                    {Math.round((course.completed / course.total) * 100)}%
                  </span>
                </div>
                <ProgressBar
                  completed={course.completed}
                  total={course.total}
                  showLabel={false}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
