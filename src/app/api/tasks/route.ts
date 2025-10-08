import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const tasks = await db.task.findMany({
      include: {
        assignee: {
          select: {
            name: true
          }
        },
        project: {
          select: {
            name: true
          }
        },
        requirement: {
          select: {
            title: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(tasks)
  } catch (error) {
    console.error('Error fetching tasks:', error)
    return NextResponse.json({ error: 'Error fetching tasks' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, priority, projectId, requirementId, assigneeId, estimatedHours, dueDate } = body

    if (!title || !projectId) {
      return NextResponse.json({ error: 'Title and project are required' }, { status: 400 })
    }

    const task = await db.task.create({
      data: {
        title,
        description,
        priority: priority || 'MEDIUM',
        projectId,
        requirementId,
        assigneeId,
        estimatedHours,
        dueDate: dueDate ? new Date(dueDate) : null,
        status: 'TODO'
      },
      include: {
        assignee: {
          select: {
            name: true
          }
        },
        project: {
          select: {
            name: true
          }
        },
        requirement: {
          select: {
            title: true
          }
        }
      }
    })

    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    console.error('Error creating task:', error)
    return NextResponse.json({ error: 'Error creating task' }, { status: 500 })
  }
}