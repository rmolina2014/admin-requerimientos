import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get('projectId')
    const assignedToId = searchParams.get('assignedToId')

    const where: any = {}
    if (projectId) where.projectId = projectId
    if (assignedToId) where.assignedToId = assignedToId

    const tasks = await prisma.task.findMany({
      where,
      include: {
        project: {
          select: { id: true, name: true }
        },
        requirement: {
          select: { id: true, title: true }
        },
        assignedTo: {
          select: { id: true, name: true, email: true }
        },
        createdBy: {
          select: { id: true, name: true, email: true }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(tasks)
  } catch (error) {
    console.error('Error fetching tasks:', error)
    return NextResponse.json(
      { error: 'Failed to fetch tasks' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      description,
      priority,
      status,
      estimatedHours,
      dueDate,
      projectId,
      requirementId,
      assignedToId,
      createdById
    } = body

    if (!title || !createdById) {
      return NextResponse.json(
        { error: 'Title and createdById are required' },
        { status: 400 }
      )
    }

    const task = await prisma.task.create({
      data: {
        title,
        description,
        priority: priority || 'MEDIA',
        status: status || 'POR_HACER',
        estimatedHours,
        dueDate: dueDate ? new Date(dueDate) : null,
        projectId,
        requirementId,
        assignedToId,
        createdById
      },
      include: {
        project: {
          select: { id: true, name: true }
        },
        requirement: {
          select: { id: true, title: true }
        },
        assignedTo: {
          select: { id: true, name: true, email: true }
        },
        createdBy: {
          select: { id: true, name: true, email: true }
        }
      }
    })

    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    console.error('Error creating task:', error)
    return NextResponse.json(
      { error: 'Failed to create task' },
      { status: 500 }
    )
  }
}