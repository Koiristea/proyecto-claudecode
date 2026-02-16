import mongoose, { Schema, Model } from 'mongoose'
import { ILessonProgress } from '@/types'

const LessonProgressSchema = new Schema<ILessonProgress>(
  {
    userId: {
      type: String,
      required: [true, 'El ID del usuario es requerido'],
    },
    lessonId: {
      type: Schema.Types.ObjectId,
      ref: 'Lesson',
      required: [true, 'El ID de la lección es requerido'],
    },
    completed: {
      type: Boolean,
      default: false,
    },
    completedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
)

LessonProgressSchema.index({ userId: 1, lessonId: 1 }, { unique: true })

const LessonProgress: Model<ILessonProgress> =
  mongoose.models.LessonProgress ||
  mongoose.model<ILessonProgress>('LessonProgress', LessonProgressSchema)

export default LessonProgress
