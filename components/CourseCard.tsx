import Link from 'next/link'
import CardBase from './ui/CardBase'

interface CourseCardProps {
  course: {
    _id: string
    title: string
    description: string
    price: number
    imageUrl: string
  }
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <CardBase
      title={course.title}
      description={course.description}
      image={course.imageUrl}
      imageAlt={course.title}
      footer={
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary-600">
            ${course.price}
          </span>
          <Link
            href={`/courses/${course._id}`}
            className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition inline-block font-medium"
          >
            Ver curso
          </Link>
        </div>
      }
    />
  )
}
