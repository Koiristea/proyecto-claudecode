import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/libs/mongodb'
import Course from '@/models/Course'
import Lesson from '@/models/Lesson'

const CourseUpdateSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().min(1).optional(),
  price: z.number().min(0).optional(),
  imageUrl: z.string().url().optional(),
})

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const course = await Course.findById(params.id)

    if (!course) {
      return NextResponse.json(
        { error: 'Curso no encontrado' },
        { status: 404 }
      )
    }

    const lessons = await Lesson.find({ courseId: params.id }).sort({ order: 1 })

    return NextResponse.json({
      ...course.toObject(),
      lessons,
    })
  } catch (error) {
    console.error('Error fetching course:', error)
    return NextResponse.json(
      { error: 'Error al obtener curso' },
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
    const validatedData = CourseUpdateSchema.parse(body)

    const course = await Course.findByIdAndUpdate(
      params.id,
      validatedData,
      { new: true, runValidators: true }
    )

    if (!course) {
      return NextResponse.json(
        { error: 'Curso no encontrado' },
        { status: 404 }
      )
    }

    return NextResponse.json(course)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Datos inválidos', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error updating course:', error)
    return NextResponse.json(
      { error: 'Error al actualizar curso' },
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

    const course = await Course.findByIdAndDelete(params.id)

    if (!course) {
      return NextResponse.json(
        { error: 'Curso no encontrado' },
        { status: 404 }
      )
    }

    await Lesson.deleteMany({ courseId: params.id })

    return NextResponse.json({ message: 'Curso eliminado exitosamente' })
  } catch (error) {
    console.error('Error deleting course:', error)
    return NextResponse.json(
      { error: 'Error al eliminar curso' },
      { status: 500 }
    )
  }
}
