import CardBase from './ui/CardBase'
import Button from './ui/Button'

interface UserCardProps {
  user: {
    _id: string
    name: string
    email: string
    subscription: string
  }
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <CardBase
      title={user.name}
      description={user.email}
      footer={
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">
            {user.subscription === 'premium' ? '⭐ Premium' : '📚 Free'}
          </span>
          <Button variant="success" size="sm">
            Ver detalles
          </Button>
        </div>
      }
    />
  )
}
