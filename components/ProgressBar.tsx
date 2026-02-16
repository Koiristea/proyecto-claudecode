interface ProgressBarProps {
  completed: number
  total: number
  showLabel?: boolean
}

export default function ProgressBar({
  completed,
  total,
  showLabel = true,
}: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <section className="w-full" aria-label="Barra de progreso">
      {showLabel && (
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-700">
            Progreso: {completed} de {total}
          </span>
          <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
            {percentage}%
          </span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
        <div
          className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500 ease-in-out shadow-sm"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-label={`${percentage}% completado`}
        />
      </div>
    </section>
  )
}
