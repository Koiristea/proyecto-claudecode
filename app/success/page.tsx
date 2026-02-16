export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">✅</div>
        <h1 className="text-4xl font-bold mb-4">¡Pago Exitoso!</h1>
        <p className="text-xl text-gray-600 mb-8">
          Gracias por tu compra. Ahora tienes acceso al curso.
        </p>
        <a
          href="/dashboard"
          className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition inline-block"
        >
          Ir al Dashboard
        </a>
      </div>
    </div>
  )
}
