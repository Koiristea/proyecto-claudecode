import { Types } from 'mongoose'

export interface ICourse {
  _id: Types.ObjectId
  title: string
  description: string
  price: number
  imageUrl: string
  lessons: Types.ObjectId[]
  createdAt: Date
  updatedAt: Date
}

export interface ILesson {
  _id: Types.ObjectId
  courseId: Types.ObjectId
  title: string
  content: string
  videoUrl?: string
  order: number
  duration: number
}

export interface ILessonProgress {
  _id: Types.ObjectId
  userId: string
  lessonId: Types.ObjectId
  completed: boolean
  completedAt?: Date
}

export interface IUser {
  _id: Types.ObjectId
  email: string
  name: string
  subscription: 'free' | 'premium'
}
