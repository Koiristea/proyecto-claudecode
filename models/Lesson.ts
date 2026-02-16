import mongoose, { Schema, Model } from 'mongoose'
import { ILesson } from '@/types'

const LessonSchema = new Schema<ILesson>(
  {
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'El ID del curso es requerido'],
    },
    title: {
      type: String,
      required: [true, 'El título es requerido'],
      trim: true,
      maxlength: [200, 'El título no puede exceder 200 caracteres'],
    },
    content: {
      type: String,
      required: [true, 'El contenido es requerido'],
    },
    videoUrl: {
      type: String,
      default: '',
    },
    order: {
      type: Number,
      required: [true, 'El orden es requerido'],
      min: [0, 'El orden no puede ser negativo'],
    },
    duration: {
      type: Number,
      required: [true, 'La duración es requerida'],
      min: [0, 'La duración no puede ser negativa'],
    },
  },
  {
    timestamps: true,
  }
)

LessonSchema.index({ courseId: 1, order: 1 })

const Lesson: Model<ILesson> =
  mongoose.models.Lesson || mongoose.model<ILesson>('Lesson', LessonSchema)

export default Lesson
