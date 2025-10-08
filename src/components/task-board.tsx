'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, MoreHorizontal, Calendar, User } from 'lucide-react'

interface Task {
  id: string
  title: string
  priority: string
  status: string
  assignee?: {
    name: string
  }
  project: {
    name: string
  }
  dueDate?: string
}

interface TaskBoardProps {
  tasks: Task[]
  onTaskUpdate: () => void
}

export function TaskBoard({ tasks, onTaskUpdate }: TaskBoardProps) {
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const filteredTasks = filterStatus === 'all'
    ? tasks
    : tasks.filter(task => task.status === filterStatus)

  const tasksByStatus = {
    TODO: filteredTasks.filter(task => task.status === 'TODO'),
    IN_PROGRESS: filteredTasks.filter(task => task.status === 'IN_PROGRESS'),
    IN_REVIEW: filteredTasks.filter(task => task.status === 'IN_REVIEW'),
    COMPLETED: filteredTasks.filter(task => task.status === 'COMPLETED')
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'URGENT': return 'bg-red-100 text-red-800 border-red-200'
      case 'HIGH': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'LOW': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const TaskColumn = ({ title, status, tasks }: { title: string; status: string; tasks: Task[] }) => (
    <div className="bg-gray-50 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-gray-900">{title}</h3>
        <Badge variant="secondary" className="text-xs">
          {tasks.length}
        </Badge>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {tasks.map((task) => (
          <Card key={task.id} className="bg-white border border-gray-200 hover:shadow-sm transition-shadow">
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <h4 className="text-sm font-medium text-gray-900 leading-tight">
                    {task.title}
                  </h4>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <Badge className={`text-xs ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </Badge>
                  <span className="text-xs text-gray-500">
                    {task.project.name}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500">
                  {task.assignee && (
                    <div className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {task.assignee.name}
                    </div>
                  )}
                  {task.dueDate && (
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {tasks.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">No hay tareas en esta columna</p>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-semibold text-gray-900">Tablero de Tareas</h2>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las tareas</SelectItem>
              <SelectItem value="TODO">Por hacer</SelectItem>
              <SelectItem value="IN_PROGRESS">En progreso</SelectItem>
              <SelectItem value="IN_REVIEW">En revisión</SelectItem>
              <SelectItem value="COMPLETED">Completadas</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button size="sm" className="bg-gray-900 hover:bg-gray-800">
          <Plus className="w-4 h-4 mr-2" />
          Nueva Tarea
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <TaskColumn
          title="Por Hacer"
          status="TODO"
          tasks={tasksByStatus.TODO}
        />
        <TaskColumn
          title="En Progreso"
          status="IN_PROGRESS"
          tasks={tasksByStatus.IN_PROGRESS}
        />
        <TaskColumn
          title="En Revisión"
          status="IN_REVIEW"
          tasks={tasksByStatus.IN_REVIEW}
        />
        <TaskColumn
          title="Completadas"
          status="COMPLETED"
          tasks={tasksByStatus.COMPLETED}
        />
      </div>
    </div>
  )
}