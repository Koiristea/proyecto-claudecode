import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-[85vh] flex items-center">
      <div className="w-full">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto py-12 md:py-20">
          <div className="mb-6 text-6xl animate-fade-in">🎓</div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-gray-900 leading-tight animate-fade-in">
            Bienvenido a <span className="text-primary-600">Cursos App</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto animate-fade-in">
            Aprende a tu ritmo con nuestros cursos online de alta calidad.
            Desarrolla nuevas habilidades y alcanza tus objetivos profesionales.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in">
            <Link
              href="/courses"
              className="bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-semibold text-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              🚀 Explorar Cursos
            </Link>
            <Link
              href="/dashboard"
              className="bg-white text-primary-600 border-2 border-primary-600 px-8 py-4 rounded-lg hover:bg-primary-50 hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-semibold text-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              📊 Mi Dashboard
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-5xl mx-auto">
          <div className="text-center p-6 rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="text-5xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Cursos de Calidad</h3>
            <p className="text-gray-600">Contenido actualizado y relevante para tu carrera profesional</p>
          </div>

          <div className="text-center p-6 rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">A Tu Ritmo</h3>
            <p className="text-gray-600">Aprende cuando quieras y donde quieras, sin presiones</p>
          </div>

          <div className="text-center p-6 rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Progreso Real</h3>
            <p className="text-gray-600">Sigue tu avance y alcanza tus metas de aprendizaje</p>
          </div>
        </div>
      </div>
    </div>
  )
}
