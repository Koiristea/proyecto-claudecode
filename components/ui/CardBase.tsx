import { ReactNode } from 'react'

interface CardBaseProps {
  title?: string
  description?: string
  image?: string
  imageAlt?: string
  footer?: ReactNode
  children?: ReactNode
  className?: string
  hover?: boolean
}

export default function CardBase({
  title,
  description,
  image,
  imageAlt = '',
  footer,
  children,
  className = '',
  hover = true,
}: CardBaseProps) {
  const hoverClass = hover ? 'hover:shadow-xl hover:-translate-y-1' : ''

  return (
    <div className={`bg-white rounded-xl shadow-md ${hoverClass} transition-all duration-300 overflow-hidden ${className}`}>
      {image && (
        <div className="overflow-hidden">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
          />
        </div>
      )}

      <div className="p-6">
        {title && <h2 className="text-2xl font-bold mb-2 text-gray-900">{title}</h2>}
        {description && <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">{description}</p>}
        {children}
      </div>

      {footer && <div className="px-6 pb-6">{footer}</div>}
    </div>
  )
}
