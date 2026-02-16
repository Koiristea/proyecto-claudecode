import mongoose, { Schema, Model } from 'mongoose'

export interface ICourseProgress {
  _id: mongoose.Types.ObjectId
  userId: string
  courseId: mongoose.Types.ObjectId
  lessonId: mongoose.Types.ObjectId
  completed: boolean
  completedAt?: Date
}

const CourseProgressSchema = new Schema<ICourseProgress>(
  {
    userId: {
      type: String,
      required: [true, 'El ID del usuario es requerido'],
    },
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'El ID del curso es requerido'],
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
    collection: 'courseprogress',
  }
)

CourseProgressSchema.index({ userId: 1, lessonId: 1 }, { unique: true })
CourseProgressSchema.index({ userId: 1, courseId: 1 })

const CourseProgress: Model<ICourseProgress> =
  mongoose.models.CourseProgress ||
  mongoose.model<ICourseProgress>('CourseProgress', CourseProgressSchema)

export default CourseProgress
