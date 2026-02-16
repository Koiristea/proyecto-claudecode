import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/libs/mongodb'
import Course from '@/models/Course'

const CourseSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1),
  price: z.number().min(0),
  imageUrl: z.string().url(),
})

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const skip = (page - 1) * limit

    const courses = await Course.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })

    const total = await Course.countDocuments()

    return NextResponse.json({
      courses,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching courses:', error)
    return NextResponse.json(
      { error: 'Error al obtener cursos' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const validatedData = CourseSchema.parse(body)

    const course = await Course.create(validatedData)

    return NextResponse.json(course, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Datos inválidos', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error creating course:', error)
    return NextResponse.json(
      { error: 'Error al crear curso' },
      { status: 500 }
    )
  }
}
