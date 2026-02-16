import LessonList from '@/components/LessonList'
import ProgressBar from '@/components/ProgressBar'
import Button from '@/components/ui/Button'

async function getCourse(id: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/courses/${id}`,
    { cache: 'no-store' }
  )

  if (!res.ok) {
    return null
  }

  return res.json()
}

export default async function CoursePage({ params }: { params: { id: string } }) {
  const course = await getCourse(params.id)

  if (!course) {
    return (
      <div className="py-8 text-center">
        <div className="text-gray-400 text-6xl mb-4">🔍</div>
        <h1 className="text-4xl font-bold mb-3 text-gray-900">Curso no encontrado</h1>
        <p className="text-gray-600 mb-6">El curso que buscas no existe o fue eliminado</p>
        <a href="/courses" className="text-primary-600 hover:text-primary-700 font-medium">
          ← Volver a cursos
        </a>
      </div>
    )
  }

  return (
    <div className="py-8 max-w-5xl mx-auto">
      <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
        <img
          src={course.imageUrl}
          alt={course.title}
          loading="lazy"
          className="w-full h-72 md:h-96 object-cover"
        />
      </div>

      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">{course.title}</h1>
        <p className="text-xl text-gray-600 leading-relaxed">{course.description}</p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10 p-6 bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg border border-primary-100">
        <div>
          <div className="text-sm text-gray-600 mb-1">Precio del curso</div>
          <span className="text-4xl font-bold text-primary-600">
            ${course.price}
          </span>
        </div>
        <Button variant="success" size="lg" className="sm:ml-auto">
          🛒 Comprar curso
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span>📚</span> Contenido del curso
        </h2>

        {!course.lessons || course.lessons.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-300 text-5xl mb-3">📝</div>
            <p className="text-gray-500">Este curso aún no tiene lecciones</p>
          </div>
        ) : (
          <LessonList lessons={course.lessons} />
        )}
      </div>

      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Tu progreso</h3>
        <ProgressBar
          completed={0}
          total={course.lessons?.length || 0}
          showLabel={true}
        />
      </div>
    </div>
  )
}
