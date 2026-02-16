import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { MongoMemoryServer } from 'mongodb-memory-server'
import mongoose from 'mongoose'
import Course from '@/models/Course'

let mongoServer: MongoMemoryServer

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create()
  const uri = mongoServer.getUri()
  await mongoose.connect(uri)
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongoServer.stop()
})

describe('Course Model', () => {
  it('should create a course successfully', async () => {
    const courseData = {
      title: 'Test Course',
      description: 'This is a test course',
      price: 99,
      imageUrl: 'https://example.com/image.jpg',
    }

    const course = await Course.create(courseData)

    expect(course.title).toBe(courseData.title)
    expect(course.description).toBe(courseData.description)
    expect(course.price).toBe(courseData.price)
    expect(course.imageUrl).toBe(courseData.imageUrl)
    expect(course._id).toBeDefined()
  })

  it('should fail to create course without required fields', async () => {
    const invalidCourse = {
      title: 'Test Course',
    }

    await expect(Course.create(invalidCourse)).rejects.toThrow()
  })

  it('should not accept negative price', async () => {
    const courseData = {
      title: 'Test Course',
      description: 'This is a test course',
      price: -10,
      imageUrl: 'https://example.com/image.jpg',
    }

    await expect(Course.create(courseData)).rejects.toThrow()
  })

  it('should find courses', async () => {
    await Course.create({
      title: 'Course 1',
      description: 'Description 1',
      price: 50,
      imageUrl: 'https://example.com/1.jpg',
    })

    await Course.create({
      title: 'Course 2',
      description: 'Description 2',
      price: 75,
      imageUrl: 'https://example.com/2.jpg',
    })

    const courses = await Course.find()
    expect(courses.length).toBeGreaterThanOrEqual(2)
  })

  it('should update a course', async () => {
    const course = await Course.create({
      title: 'Original Title',
      description: 'Original description',
      price: 100,
      imageUrl: 'https://example.com/original.jpg',
    })

    const updatedCourse = await Course.findByIdAndUpdate(
      course._id,
      { title: 'Updated Title' },
      { new: true }
    )

    expect(updatedCourse?.title).toBe('Updated Title')
  })

  it('should delete a course', async () => {
    const course = await Course.create({
      title: 'To Delete',
      description: 'Will be deleted',
      price: 50,
      imageUrl: 'https://example.com/delete.jpg',
    })

    await Course.findByIdAndDelete(course._id)

    const foundCourse = await Course.findById(course._id)
    expect(foundCourse).toBeNull()
  })
})
