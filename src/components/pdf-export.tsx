'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Download, FileText } from 'lucide-react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

interface Project {
  id: string
  name: string
  description?: string
  status: string
  createdAt: string
  _count: {
    requirements: number
    tasks: number
  }
}

interface Requirement {
  id: string
  title: string
  description?: string
  priority: string
  status: string
  category: string
  startDate?: string
  endDate?: string
  project: {
    name: string
  }
}

interface Task {
  id: string
  title: string
  description?: string
  priority: string
  status: string
  startDate?: string
  endDate?: string
  dueDate?: string
  assignee?: {
    name: string
  }
  project: {
    name: string
  }
}

interface PDFExportProps {
  projects: Project[]
  requirements: Requirement[]
  tasks: Task[]
}

export function PDFExport({ projects, requirements, tasks }: PDFExportProps) {
  const [exporting, setExporting] = useState(false)

  const generatePDF = async () => {
    setExporting(true)

    try {
      const pdf = new jsPDF()
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      let yPosition = 20

      // Título
      pdf.setFontSize(20)
      pdf.text('ReqManager - Reporte de Proyectos', pageWidth / 2, yPosition, { align: 'center' })
      yPosition += 20

      // Fecha de generación
      pdf.setFontSize(10)
      pdf.text(`Generado el: ${new Date().toLocaleDateString('es-ES')}`, 20, yPosition)
      yPosition += 15

      // Estadísticas generales
      pdf.setFontSize(14)
      pdf.text('Estadísticas Generales', 20, yPosition)
      yPosition += 10

      pdf.setFontSize(10)
      pdf.text(`Total de Proyectos: ${projects.length}`, 30, yPosition)
      yPosition += 8
      pdf.text(`Total de Requerimientos: ${requirements.length}`, 30, yPosition)
      yPosition += 8
      pdf.text(`Total de Tareas: ${tasks.length}`, 30, yPosition)
      yPosition += 8
      pdf.text(`Tareas Completadas: ${tasks.filter(t => t.status === 'COMPLETED').length}`, 30, yPosition)
      yPosition += 15

      // Proyectos
      if (projects.length > 0) {
        pdf.setFontSize(14)
        pdf.text('Proyectos', 20, yPosition)
        yPosition += 10

        projects.forEach((project, index) => {
          if (yPosition > pageHeight - 50) {
            pdf.addPage()
            yPosition = 20
          }

          pdf.setFontSize(12)
          pdf.text(`${index + 1}. ${project.name}`, 20, yPosition)
          yPosition += 8

          pdf.setFontSize(10)
          if (project.description) {
            pdf.text(`Descripción: ${project.description}`, 30, yPosition)
            yPosition += 6
          }
          pdf.text(`Estado: ${project.status}`, 30, yPosition)
          yPosition += 6
          pdf.text(`Requerimientos: ${project._count.requirements}`, 30, yPosition)
          yPosition += 6
          pdf.text(`Tareas: ${project._count.tasks}`, 30, yPosition)
          yPosition += 10
        })
      }

      // Requerimientos
      if (requirements.length > 0) {
        if (yPosition > pageHeight - 50) {
          pdf.addPage()
          yPosition = 20
        }

        pdf.setFontSize(14)
        pdf.text('Requerimientos', 20, yPosition)
        yPosition += 10

        requirements.forEach((req, index) => {
          if (yPosition > pageHeight - 80) {
            pdf.addPage()
            yPosition = 20
          }

          pdf.setFontSize(12)
          pdf.text(`${index + 1}. ${req.title}`, 20, yPosition)
          yPosition += 8

          pdf.setFontSize(10)
          pdf.text(`Proyecto: ${req.project.name}`, 30, yPosition)
          yPosition += 6
          pdf.text(`Categoría: ${req.category}`, 30, yPosition)
          yPosition += 6
          pdf.text(`Prioridad: ${req.priority}`, 30, yPosition)
          yPosition += 6
          pdf.text(`Estado: ${req.status}`, 30, yPosition)
          yPosition += 6

          if (req.startDate) {
            pdf.text(`Fecha Inicio: ${new Date(req.startDate).toLocaleDateString('es-ES')}`, 30, yPosition)
            yPosition += 6
          }
          if (req.endDate) {
            pdf.text(`Fecha Fin: ${new Date(req.endDate).toLocaleDateString('es-ES')}`, 30, yPosition)
            yPosition += 6
          }

          if (req.description) {
            pdf.text(`Descripción: ${req.description.substring(0, 100)}${req.description.length > 100 ? '...' : ''}`, 30, yPosition)
            yPosition += 8
          }
        })
      }

      // Tareas
      if (tasks.length > 0) {
        if (yPosition > pageHeight - 50) {
          pdf.addPage()
          yPosition = 20
        }

        pdf.setFontSize(14)
        pdf.text('Tareas', 20, yPosition)
        yPosition += 10

        tasks.forEach((task, index) => {
          if (yPosition > pageHeight - 70) {
            pdf.addPage()
            yPosition = 20
          }

          pdf.setFontSize(12)
          pdf.text(`${index + 1}. ${task.title}`, 20, yPosition)
          yPosition += 8

          pdf.setFontSize(10)
          pdf.text(`Proyecto: ${task.project.name}`, 30, yPosition)
          yPosition += 6
          pdf.text(`Prioridad: ${task.priority}`, 30, yPosition)
          yPosition += 6
          pdf.text(`Estado: ${task.status}`, 30, yPosition)
          yPosition += 6

          if (task.assignee) {
            pdf.text(`Asignado a: ${task.assignee.name}`, 30, yPosition)
            yPosition += 6
          }

          if (task.startDate) {
            pdf.text(`Fecha Inicio: ${new Date(task.startDate).toLocaleDateString('es-ES')}`, 30, yPosition)
            yPosition += 6
          }
          if (task.endDate) {
            pdf.text(`Fecha Fin: ${new Date(task.endDate).toLocaleDateString('es-ES')}`, 30, yPosition)
            yPosition += 6
          }
          if (task.dueDate) {
            pdf.text(`Fecha Límite: ${new Date(task.dueDate).toLocaleDateString('es-ES')}`, 30, yPosition)
            yPosition += 6
          }

          if (task.description) {
            pdf.text(`Descripción: ${task.description.substring(0, 80)}${task.description.length > 80 ? '...' : ''}`, 30, yPosition)
            yPosition += 8
          }
        })
      }

      // Pie de página
      const pageCount = pdf.getNumberOfPages()
      for (let i = 1; i <= pageCount; i++) {
        pdf.setPage(i)
        pdf.setFontSize(8)
        pdf.text(`Página ${i} de ${pageCount}`, pageWidth - 30, pageHeight - 10)
        pdf.text('Generado por ReqManager', 20, pageHeight - 10)
      }

      // Descargar PDF
      pdf.save(`reqmanager-reporte-${new Date().toISOString().split('T')[0]}.pdf`)

    } catch (error) {
      console.error('Error generando PDF:', error)
      alert('Error al generar el PDF. Por favor, inténtalo de nuevo.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <Button
      onClick={generatePDF}
      disabled={exporting}
      variant="outline"
      size="sm"
      className="bg-red-50 border-red-200 hover:bg-red-100 text-red-700"
    >
      {exporting ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-700 mr-2"></div>
          Generando...
        </>
      ) : (
        <>
          <Download className="w-4 h-4 mr-2" />
          Exportar PDF
        </>
      )}
    </Button>
  )
}