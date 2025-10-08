import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const requirements = await db.requirement.findMany({
      include: {
        project: {
          select: {
            name: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(requirements)
  } catch (error) {
    console.error('Error fetching requirements:', error)
    return NextResponse.json({ error: 'Error fetching requirements' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, category, acceptanceCriteria, priority, projectId } = body

    if (!title || !description || !category || !projectId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const requirement = await db.requirement.create({
      data: {
        title,
        description,
        category,
        acceptanceCriteria,
        priority: priority || 'MEDIUM',
        projectId,
        status: 'PENDING'
      },
      include: {
        project: {
          select: {
            name: true
          }
        }
      }
    })

    return NextResponse.json(requirement, { status: 201 })
  } catch (error) {
    console.error('Error creating requirement:', error)
    return NextResponse.json({ error: 'Error creating requirement' }, { status: 500 })
  }
}