import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { MongoMemoryServer } from 'mongodb-memory-server'
import mongoose from 'mongoose'
import Course from '@/models/Course'
import Lesson from '@/models/Lesson'
import CourseProgress from '@/models/CourseProgress'
import { markLessonComplete, calculateCourseProgress } from '@/libs/progress'

let mongoServer: MongoMemoryServer
let testCourse: any
let testLesson: any

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create()
  const uri = mongoServer.getUri()
  await mongoose.connect(uri)

  testCourse = await Course.create({
    title: 'Test Course for Progress',
    description: 'Course for testing progress',
    price: 100,
    imageUrl: 'https://example.com/course.jpg',
  })

  testLesson = await Lesson.create({
    courseId: testCourse._id,
    title: 'Test Lesson',
    content: 'Lesson content',
    order: 1,
    duration: 30,
  })
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongoServer.stop()
})

describe('Progress System', () => {
  it('should create progress when marking lesson as complete', async () => {
    const userId = 'testuser123'

    const progress = await markLessonComplete(
      userId,
      testLesson._id.toString(),
      true
    )

    expect(progress).toBeDefined()
    expect(progress.userId).toBe(userId)
    expect(progress.lessonId.toString()).toBe(testLesson._id.toString())
    expect(progress.completed).toBe(true)
    expect(progress.completedAt).toBeDefined()
  })

  // TEST DEL BUG FIX: Este test verifica que el await fue agregado correctamente
  it('should persist progress to database (bug fix verification)', async () => {
    const userId = 'testuser456'

    const progress = await markLessonComplete(
      userId,
      testLesson._id.toString(),
      true
    )

    expect(progress._id).toBeDefined()

    const savedProgress = await CourseProgress.findById(progress._id)

    expect(savedProgress).toBeDefined()
    expect(savedProgress?.userId).toBe(userId)
    expect(savedProgress?.completed).toBe(true)
  })

  it('should calculate course progress correctly', async () => {
    const userId = 'testuser789'

    await Lesson.create({
      courseId: testCourse._id,
      title: 'Lesson 2',
      content: 'Content 2',
      order: 2,
      duration: 20,
    })

    await Lesson.create({
      courseId: testCourse._id,
      title: 'Lesson 3',
      content: 'Content 3',
      order: 3,
      duration: 25,
    })

    await markLessonComplete(userId, testLesson._id.toString(), true)

    const progress = await calculateCourseProgress(
      userId,
      testCourse._id.toString()
    )

    expect(progress.total).toBeGreaterThanOrEqual(3)
    expect(progress.completed).toBe(1)
    expect(progress.percentage).toBeGreaterThan(0)
  })

  it('should update existing progress', async () => {
    const userId = 'testuserUpdate'

    await markLessonComplete(userId, testLesson._id.toString(), true)

    const updatedProgress = await markLessonComplete(
      userId,
      testLesson._id.toString(),
      false
    )

    expect(updatedProgress.completed).toBe(false)
  })

  it('should track multiple lessons for same user', async () => {
    const userId = 'testuserMultiple'

    const lesson1 = await Lesson.create({
      courseId: testCourse._id,
      title: 'Multi Lesson 1',
      content: 'Content 1',
      order: 10,
      duration: 15,
    })

    const lesson2 = await Lesson.create({
      courseId: testCourse._id,
      title: 'Multi Lesson 2',
      content: 'Content 2',
      order: 11,
      duration: 20,
    })

    await markLessonComplete(userId, lesson1._id.toString(), true)
    await markLessonComplete(userId, lesson2._id.toString(), true)

    const allProgress = await CourseProgress.find({ userId })
    expect(allProgress.length).toBeGreaterThanOrEqual(2)
  })
})
