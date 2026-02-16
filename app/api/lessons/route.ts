import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/libs/mongodb'
import Lesson from '@/models/Lesson'
import Course from '@/models/Course'

const LessonSchema = z.object({
  courseId: z.string(),
  title: z.string().min(1).max(200),
  content: z.string().min(1),
  videoUrl: z.string().optional(),
  order: z.number().min(0),
  duration: z.number().min(0),
})

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const courseId = searchParams.get('courseId')

    if (!courseId) {
      return NextResponse.json(
        { error: 'courseId es requerido' },
        { status: 400 }
      )
    }

    const lessons = await Lesson.find({ courseId }).sort({ order: 1 })

    return NextResponse.json({ lessons })
  } catch (error) {
    console.error('Error fetching lessons:', error)
    return NextResponse.json(
      { error: 'Error al obtener lecciones' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const validatedData = LessonSchema.parse(body)

    const course = await Course.findById(validatedData.courseId)
    if (!course) {
      return NextResponse.json(
        { error: 'Curso no encontrado' },
        { status: 404 }
      )
    }

    const lesson = await Lesson.create(validatedData)

    await Course.findByIdAndUpdate(validatedData.courseId, {
      $push: { lessons: lesson._id },
    })

    return NextResponse.json(lesson, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Datos inválidos', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error creating lesson:', error)
    return NextResponse.json(
      { error: 'Error al crear lección' },
      { status: 500 }
    )
  }
}
