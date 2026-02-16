import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { MongoMemoryServer } from 'mongodb-memory-server'
import mongoose from 'mongoose'
import Course from '@/models/Course'
import Lesson from '@/models/Lesson'

let mongoServer: MongoMemoryServer
let testCourse: any

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create()
  const uri = mongoServer.getUri()
  await mongoose.connect(uri)

  testCourse = await Course.create({
    title: 'Test Course for Lessons',
    description: 'Course for testing lessons',
    price: 100,
    imageUrl: 'https://example.com/course.jpg',
  })
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongoServer.stop()
})

describe('Lesson Model', () => {
  it('should create a lesson successfully', async () => {
    const lessonData = {
      courseId: testCourse._id,
      title: 'Test Lesson',
      content: 'This is test content',
      order: 1,
      duration: 30,
    }

    const lesson = await Lesson.create(lessonData)

    expect(lesson.title).toBe(lessonData.title)
    expect(lesson.content).toBe(lessonData.content)
    expect(lesson.order).toBe(lessonData.order)
    expect(lesson.duration).toBe(lessonData.duration)
    expect(lesson.courseId.toString()).toBe(testCourse._id.toString())
  })

  it('should fail to create lesson without required fields', async () => {
    const invalidLesson = {
      title: 'Test Lesson',
    }

    await expect(Lesson.create(invalidLesson)).rejects.toThrow()
  })

  it('should find lessons by courseId', async () => {
    await Lesson.create({
      courseId: testCourse._id,
      title: 'Lesson 1',
      content: 'Content 1',
      order: 1,
      duration: 20,
    })

    await Lesson.create({
      courseId: testCourse._id,
      title: 'Lesson 2',
      content: 'Content 2',
      order: 2,
      duration: 25,
    })

    const lessons = await Lesson.find({ courseId: testCourse._id }).sort({ order: 1 })
    expect(lessons.length).toBeGreaterThanOrEqual(2)

    // Verificar que el orden está correcto si hay al menos 2 lecciones
    if (lessons.length >= 2) {
      expect(lessons[0].order).toBeLessThanOrEqual(lessons[1].order)
    }
  })

  it('should update a lesson', async () => {
    const lesson = await Lesson.create({
      courseId: testCourse._id,
      title: 'Original Lesson',
      content: 'Original content',
      order: 1,
      duration: 30,
    })

    const updatedLesson = await Lesson.findByIdAndUpdate(
      lesson._id,
      { title: 'Updated Lesson' },
      { new: true }
    )

    expect(updatedLesson?.title).toBe('Updated Lesson')
  })

  it('should delete a lesson', async () => {
    const lesson = await Lesson.create({
      courseId: testCourse._id,
      title: 'To Delete',
      content: 'Will be deleted',
      order: 99,
      duration: 10,
    })

    await Lesson.findByIdAndDelete(lesson._id)

    const foundLesson = await Lesson.findById(lesson._id)
    expect(foundLesson).toBeNull()
  })
})
