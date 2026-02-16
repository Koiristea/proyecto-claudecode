export default function CancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">❌</div>
        <h1 className="text-4xl font-bold mb-4">Pago Cancelado</h1>
        <p className="text-xl text-gray-600 mb-8">
          No se realizó ningún cargo. Puedes intentarlo de nuevo cuando quieras.
        </p>
        <a
          href="/courses"
          className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition inline-block"
        >
          Volver a Cursos
        </a>
      </div>
    </div>
  )
}
