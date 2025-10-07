'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, User, Calendar, Clock } from 'lucide-react'

interface Task {
  id: string
  title: string
  description: string | null
  priority: string
  status: string
  estimatedHours: number | null
  dueDate: string | null
  project: {
    id: string
    name: string
  } | null
  requirement: {
    id: string
    title: string
  } | null
  assignedTo: {
    id: string
    name: string
  } | null
  createdBy: {
    id: string
    name: string
  }
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const response = await fetch('/api/tasks')
      if (response.ok) {
        const data = await response.json()
        setTasks(data)
      }
    } catch (error) {
      console.error('Error fetching tasks:', error)
    } finally {
      setLoading(false)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'BAJA':
        return 'bg-green-100 text-green-800'
      case 'MEDIA':
        return 'bg-yellow-100 text-yellow-800'
      case 'ALTA':
        return 'bg-orange-100 text-orange-800'
      case 'URGENTE':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'BAJA':
        return 'Baja'
      case 'MEDIA':
        return 'Media'
      case 'ALTA':
        return 'Alta'
      case 'URGENTE':
        return 'Urgente'
      default:
        return priority
    }
  }

  const getColumnTasks = (status: string) => {
    return tasks.filter(task => task.status === status)
  }

  const kanbanColumns = [
    { id: 'POR_HACER', title: 'Por Hacer', color: 'bg-gray-100' },
    { id: 'EN_PROGRESO', title: 'En Progreso', color: 'bg-yellow-100' },
    { id: 'EN_REVISION', title: 'En Revisión', color: 'bg-blue-100' },
    { id: 'COMPLETADO', title: 'Completado', color: 'bg-green-100' }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Cargando tareas...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold text-gray-900">Sistema de Gestión de Requerimientos</h1>
            <nav className="flex space-x-4">
              <Link href="/projects">
                <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                  Proyectos
                </Button>
              </Link>
              <Link href="/requirements">
                <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                  Requerimientos
                </Button>
              </Link>
              <Link href="/tasks">
                <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                  Tareas
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Tablero Kanban</h2>
            <p className="text-gray-600">Gestión visual de tareas</p>
          </div>
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Nueva Tarea
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kanbanColumns.map((column) => (
            <div key={column.id} className="space-y-4">
              <div className={`${column.color} p-4 rounded-lg border`}>
                <h3 className="font-semibold text-gray-900 mb-2">{column.title}</h3>
                <div className="text-sm text-gray-600">
                  {getColumnTasks(column.id).length} tareas
                </div>
              </div>

              <div className="space-y-3">
                {getColumnTasks(column.id).map((task) => (
                  <Card key={task.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-sm font-medium leading-tight">
                          {task.title}
                        </CardTitle>
                        <Badge variant="outline" className={getPriorityColor(task.priority)}>
                          {getPriorityText(task.priority)}
                        </Badge>
                      </div>
                      {task.description && (
                        <CardDescription className="text-xs mt-1">
                          {task.description.length > 100
                            ? `${task.description.substring(0, 100)}...`
                            : task.description}
                        </CardDescription>
                      )}
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-2">
                        {task.assignedTo && (
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <User className="h-3 w-3" />
                            <span>{task.assignedTo.name}</span>
                          </div>
                        )}
                        {task.dueDate && (
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <Calendar className="h-3 w-3" />
                            <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                          </div>
                        )}
                        {task.estimatedHours && (
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <Clock className="h-3 w-3" />
                            <span>{task.estimatedHours}h</span>
                          </div>
                        )}
                        {task.project && (
                          <div className="text-xs text-gray-500 mt-2">
                            Proyecto: {task.project.name}
                          </div>
                        )}
                        {task.requirement && (
                          <div className="text-xs text-gray-500">
                            Req: {task.requirement.title}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {getColumnTasks(column.id).length === 0 && (
                  <div className="text-center py-8 text-gray-400">
                    <div className="text-sm">No hay tareas</div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}