import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/libs/mongodb'
import CourseProgress from '@/models/CourseProgress'
import { markLessonComplete } from '@/libs/progress'

const ProgressUpdateSchema = z.object({
  userId: z.string(),
  completed: z.boolean(),
})

export async function GET(
  request: NextRequest,
  { params }: { params: { lessonId: string } }
) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'userId es requerido' },
        { status: 400 }
      )
    }

    const progress = await CourseProgress.findOne({
      userId,
      lessonId: params.lessonId,
    })

    if (!progress) {
      return NextResponse.json(
        { error: 'Progreso no encontrado' },
        { status: 404 }
      )
    }

    return NextResponse.json(progress)
  } catch (error) {
    console.error('Error fetching progress:', error)
    return NextResponse.json(
      { error: 'Error al obtener progreso' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { lessonId: string } }
) {
  try {
    await connectDB()

    const body = await request.json()
    const validatedData = ProgressUpdateSchema.parse(body)

    const progress = await markLessonComplete(
      validatedData.userId,
      params.lessonId,
      validatedData.completed
    )

    return NextResponse.json(progress)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Datos inválidos', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error updating progress:', error)
    return NextResponse.json(
      { error: 'Error al actualizar progreso' },
      { status: 500 }
    )
  }
}
