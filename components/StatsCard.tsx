interface StatsCardProps {
  title: string
  value: string | number
  color?: 'blue' | 'green' | 'purple' | 'gray'
}

export default function StatsCard({ title, value, color = 'blue' }: StatsCardProps) {
  const colorClasses = {
    blue: 'text-primary-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    gray: 'text-gray-700',
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="text-sm text-gray-500 mb-2">{title}</div>
      <div className={`text-3xl font-bold ${colorClasses[color]}`}>{value}</div>
    </div>
  )
}
