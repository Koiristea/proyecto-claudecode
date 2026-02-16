import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/libs/mongodb'
import { getUserProgress, markLessonComplete } from '@/libs/progress'

const ProgressSchema = z.object({
  userId: z.string(),
  lessonId: z.string(),
  completed: z.boolean(),
})

export async function GET(request: NextRequest) {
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

    const progress = await getUserProgress(userId)

    return NextResponse.json({ progress })
  } catch (error) {
    console.error('Error fetching progress:', error)
    return NextResponse.json(
      { error: 'Error al obtener progreso' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const validatedData = ProgressSchema.parse(body)

    // FIX: Agregado await para asegurar que la operación se complete antes de responder
    // Antes: const progress = markLessonComplete(...) <- retornaba Promise sin resolver
    // Ahora: const progress = await markLessonComplete(...) <- espera a que se guarde en DB
    const progress = await markLessonComplete(
      validatedData.userId,
      validatedData.lessonId,
      validatedData.completed
    )

    console.log('✅ Progreso guardado exitosamente:', progress._id)

    return NextResponse.json(progress, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Datos inválidos', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error saving progress:', error)
    return NextResponse.json(
      { error: 'Error al guardar progreso' },
      { status: 500 }
    )
  }
}
