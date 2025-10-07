'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Eye, Edit, FileText, CheckCircle, Clock, AlertCircle, XCircle } from 'lucide-react'

interface Requirement {
  id: string
  title: string
  description: string | null
  category: string | null
  priority: string
  status: string
  createdAt: string
  project: {
    id: string
    name: string
  }
  createdBy: {
    id: string
    name: string
  }
  _count: {
    tasks: number
  }
}

export default function RequirementsPage() {
  const [requirements, setRequirements] = useState<Requirement[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRequirements()
  }, [])

  const fetchRequirements = async () => {
    try {
      const response = await fetch('/api/requirements')
      if (response.ok) {
        const data = await response.json()
        setRequirements(data)
      }
    } catch (error) {
      console.error('Error fetching requirements:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDIENTE':
        return <Clock className="h-4 w-4" />
      case 'APROBADO':
        return <CheckCircle className="h-4 w-4" />
      case 'RECHAZADO':
        return <XCircle className="h-4 w-4" />
      case 'EN_PROGRESO':
        return <AlertCircle className="h-4 w-4" />
      case 'COMPLETADO':
        return <CheckCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDIENTE':
        return 'bg-gray-100 text-gray-800'
      case 'APROBADO':
        return 'bg-green-100 text-green-800'
      case 'RECHAZADO':
        return 'bg-red-100 text-red-800'
      case 'EN_PROGRESO':
        return 'bg-yellow-100 text-yellow-800'
      case 'COMPLETADO':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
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

  const getStatusText = (status: string) => {
    switch (status) {
      case 'PENDIENTE':
        return 'Pendiente'
      case 'APROBADO':
        return 'Aprobado'
      case 'RECHAZADO':
        return 'Rechazado'
      case 'EN_PROGRESO':
        return 'En Progreso'
      case 'COMPLETADO':
        return 'Completado'
      default:
        return status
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Cargando requerimientos...</div>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Requerimientos</h2>
            <p className="text-gray-600">Gestión de requerimientos funcionales</p>
          </div>
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Nuevo Requerimiento
          </Button>
        </div>

        {requirements.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No hay requerimientos</h3>
            <p className="text-gray-600 mb-4">Comienza creando tu primer requerimiento</p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Crear Requerimiento
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {requirements.map((requirement) => (
              <Card key={requirement.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{requirement.title}</CardTitle>
                      <CardDescription className="mb-3">
                        {requirement.description || 'Sin descripción'}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Badge className={getStatusColor(requirement.status)}>
                        {getStatusIcon(requirement.status)}
                        <span className="ml-1">{getStatusText(requirement.status)}</span>
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Proyecto:</span>
                      <span className="font-medium">{requirement.project.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Categoría:</span>
                      <span className="font-medium">{requirement.category || 'Sin categoría'}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Prioridad:</span>
                      <Badge variant="outline" className={getPriorityColor(requirement.priority)}>
                        {getPriorityText(requirement.priority)}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Tareas:</span>
                      <span className="font-medium">{requirement._count.tasks}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Creado por:</span>
                      <span className="font-medium">{requirement.createdBy.name}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="h-4 w-4 mr-1" />
                      Ver
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="h-4 w-4 mr-1" />
                      Editar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}