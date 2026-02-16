import CourseCard from '@/components/CourseCard'

async function getCourses() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/courses`, {
    cache: 'no-store',
  })

  if (!res.ok) {
    return { courses: [] }
  }

  return res.json()
}

export default async function CoursesPage() {
  const data = await getCourses()
  const courses = data.courses || []

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-3 text-gray-900">Cursos Disponibles</h1>
        <p className="text-lg text-gray-600">Explora nuestra colección de cursos profesionales</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <div className="text-gray-400 text-5xl mb-4">📚</div>
            <p className="text-gray-500 text-lg">No hay cursos disponibles aún</p>
            <p className="text-gray-400 text-sm mt-2">Vuelve pronto para ver nuestras novedades</p>
          </div>
        ) : (
          courses.map((course: any) => (
            <CourseCard key={course._id} course={course} />
          ))
        )}
      </div>
    </div>
  )
}
