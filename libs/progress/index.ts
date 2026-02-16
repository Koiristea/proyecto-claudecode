import CourseProgress from '@/models/CourseProgress'
import Lesson from '@/models/Lesson'
import connectDB from '@/libs/mongodb'

export async function calculateCourseProgress(
  userId: string,
  courseId: string
): Promise<{ completed: number; total: number; percentage: number }> {
  await connectDB()

  const lessons = await Lesson.find({ courseId })
  const total = lessons.length

  if (total === 0) {
    return { completed: 0, total: 0, percentage: 0 }
  }

  const completedProgress = await CourseProgress.countDocuments({
    userId,
    courseId,
    completed: true,
  })

  const percentage = Math.round((completedProgress / total) * 100)

  return { completed: completedProgress, total, percentage }
}

export async function markLessonComplete(
  userId: string,
  lessonId: string,
  completed: boolean
): Promise<any> {
  await connectDB()

  const lesson = await Lesson.findById(lessonId)
  if (!lesson) {
    throw new Error('Lección no encontrada')
  }

  const courseId = lesson.courseId

  const progress = await CourseProgress.findOneAndUpdate(
    { userId, lessonId },
    {
      userId,
      courseId,
      lessonId,
      completed,
      completedAt: completed ? new Date() : undefined,
    },
    { upsert: true, new: true, runValidators: true }
  )

  return progress
}

export async function getCourseProgress(
  userId: string,
  courseId: string
): Promise<any[]> {
  await connectDB()

  const progress = await CourseProgress.find({
    userId,
    courseId,
  }).populate('lessonId')

  return progress
}

export async function getUserProgress(userId: string): Promise<any[]> {
  await connectDB()

  const progress = await CourseProgress.find({ userId })
    .populate('lessonId')
    .populate('courseId')

  return progress
}
