import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/libs/mongodb'
import Lesson from '@/models/Lesson'

const LessonUpdateSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  content: z.string().min(1).optional(),
  videoUrl: z.string().optional(),
  order: z.number().min(0).optional(),
  duration: z.number().min(0).optional(),
})

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const lesson = await Lesson.findById(params.id)

    if (!lesson) {
      return NextResponse.json(
        { error: 'Lección no encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json(lesson)
  } catch (error) {
    console.error('Error fetching lesson:', error)
    return NextResponse.json(
      { error: 'Error al obtener lección' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const body = await request.json()
    const validatedData = LessonUpdateSchema.parse(body)

    const lesson = await Lesson.findByIdAndUpdate(
      params.id,
      validatedData,
      { new: true, runValidators: true }
    )

    if (!lesson) {
      return NextResponse.json(
        { error: 'Lección no encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json(lesson)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Datos inválidos', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error updating lesson:', error)
    return NextResponse.json(
      { error: 'Error al actualizar lección' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const lesson = await Lesson.findByIdAndDelete(params.id)

    if (!lesson) {
      return NextResponse.json(
        { error: 'Lección no encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: 'Lección eliminada exitosamente' })
  } catch (error) {
    console.error('Error deleting lesson:', error)
    return NextResponse.json(
      { error: 'Error al eliminar lección' },
      { status: 500 }
    )
  }
}
