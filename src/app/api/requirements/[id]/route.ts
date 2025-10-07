import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const requirement = await prisma.requirement.findUnique({
      where: { id: params.id },
      include: {
        project: {
          select: { id: true, name: true, status: true }
        },
        createdBy: {
          select: { id: true, name: true, email: true, role: true }
        },
        tasks: {
          include: {
            assignedTo: {
              select: { id: true, name: true }
            },
            createdBy: {
              select: { id: true, name: true }
            }
          }
        }
      }
    })

    if (!requirement) {
      return NextResponse.json(
        { error: 'Requirement not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(requirement)
  } catch (error) {
    console.error('Error fetching requirement:', error)
    return NextResponse.json(
      { error: 'Failed to fetch requirement' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const {
      title,
      description,
      category,
      acceptanceCriteria,
      priority,
      status
    } = body

    const requirement = await prisma.requirement.update({
      where: { id: params.id },
      data: {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(category !== undefined && { category }),
        ...(acceptanceCriteria !== undefined && { acceptanceCriteria }),
        ...(priority && { priority }),
        ...(status && { status })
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

    return NextResponse.json(requirement)
  } catch (error) {
    console.error('Error updating requirement:', error)
    return NextResponse.json(
      { error: 'Failed to update requirement' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.requirement.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Requirement deleted successfully' })
  } catch (error) {
    console.error('Error deleting requirement:', error)
    return NextResponse.json(
      { error: 'Failed to delete requirement' },
      { status: 500 }
    )
  }
}