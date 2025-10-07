import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get('projectId')

    const where = projectId ? { projectId } : {}

    const requirements = await prisma.requirement.findMany({
      where,
      include: {
        project: {
          select: { id: true, name: true }
        },
        createdBy: {
          select: { id: true, name: true, email: true }
        },
        tasks: {
          select: { id: true, status: true }
        },
        _count: {
          select: {
            tasks: true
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
    return NextResponse.json(
      { error: 'Failed to fetch requirements' },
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
      category,
      acceptanceCriteria,
      priority,
      projectId,
      createdById
    } = body

    if (!title || !projectId || !createdById) {
      return NextResponse.json(
        { error: 'Title, projectId, and createdById are required' },
        { status: 400 }
      )
    }

    const requirement = await prisma.requirement.create({
      data: {
        title,
        description,
        category,
        acceptanceCriteria,
        priority: priority || 'MEDIA',
        projectId,
        createdById
      },
      include: {
        project: {
          select: { id: true, name: true }
        },
        createdBy: {
          select: { id: true, name: true, email: true }
        }
      }
    })

    return NextResponse.json(requirement, { status: 201 })
  } catch (error) {
    console.error('Error creating requirement:', error)
    return NextResponse.json(
      { error: 'Failed to create requirement' },
      { status: 500 }
    )
  }
}