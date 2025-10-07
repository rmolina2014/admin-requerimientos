import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create users
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      role: 'ADMIN',
    },
  })

  const pm = await prisma.user.upsert({
    where: { email: 'pm@example.com' },
    update: {},
    create: {
      email: 'pm@example.com',
      name: 'Project Manager',
      role: 'PROJECT_MANAGER',
    },
  })

  const dev1 = await prisma.user.upsert({
    where: { email: 'dev1@example.com' },
    update: {},
    create: {
      email: 'dev1@example.com',
      name: 'Developer One',
      role: 'DEVELOPER',
    },
  })

  const dev2 = await prisma.user.upsert({
    where: { email: 'dev2@example.com' },
    update: {},
    create: {
      email: 'dev2@example.com',
      name: 'Developer Two',
      role: 'DEVELOPER',
    },
  })

  // Create projects
  const inventoryProject = await prisma.project.upsert({
    where: { id: 'inventory-project' },
    update: {},
    create: {
      id: 'inventory-project',
      name: 'Sistema de Inventarios',
      description: 'Sistema completo para gestión de inventarios empresariales',
      status: 'EN_PROGRESO',
      createdById: pm.id,
    },
  })

  const elearningProject = await prisma.project.upsert({
    where: { id: 'elearning-project' },
    update: {},
    create: {
      id: 'elearning-project',
      name: 'Plataforma E-learning',
      description: 'Plataforma educativa con cursos interactivos',
      status: 'PRUEBAS',
      createdById: pm.id,
    },
  })

  // Create requirements
  const req1 = await prisma.requirement.upsert({
    where: { id: 'req-1' },
    update: {},
    create: {
      id: 'req-1',
      title: 'Gestión de Productos',
      description: 'Módulo para agregar, editar y eliminar productos del inventario',
      category: 'Funcional',
      acceptanceCriteria: 'El usuario puede CRUD productos, validar datos, subir imágenes',
      priority: 'ALTA',
      status: 'APROBADO',
      projectId: inventoryProject.id,
      createdById: pm.id,
    },
  })

  const req2 = await prisma.requirement.upsert({
    where: { id: 'req-2' },
    update: {},
    create: {
      id: 'req-2',
      title: 'Reportes de Inventario',
      description: 'Generación de reportes automáticos de stock y movimientos',
      category: 'Funcional',
      acceptanceCriteria: 'Reportes PDF/Excel, filtros por fecha y categoría',
      priority: 'MEDIA',
      status: 'EN_PROGRESO',
      projectId: inventoryProject.id,
      createdById: pm.id,
    },
  })

  const req3 = await prisma.requirement.upsert({
    where: { id: 'req-3' },
    update: {},
    create: {
      id: 'req-3',
      title: 'Sistema de Cursos',
      description: 'Módulo principal para creación y gestión de cursos',
      category: 'Funcional',
      acceptanceCriteria: 'CRUD cursos, asignación de instructores, progreso de estudiantes',
      priority: 'ALTA',
      status: 'APROBADO',
      projectId: elearningProject.id,
      createdById: pm.id,
    },
  })

  // Create tasks
  const task1 = await prisma.task.upsert({
    where: { id: 'task-1' },
    update: {},
    create: {
      id: 'task-1',
      title: 'Implementar API de Productos',
      description: 'Crear endpoints REST para gestión de productos',
      priority: 'ALTA',
      status: 'EN_PROGRESO',
      estimatedHours: 16,
      dueDate: new Date('2024-12-15'),
      projectId: inventoryProject.id,
      requirementId: req1.id,
      assignedToId: dev1.id,
      createdById: pm.id,
    },
  })

  const task2 = await prisma.task.upsert({
    where: { id: 'task-2' },
    update: {},
    create: {
      id: 'task-2',
      title: 'Diseñar Base de Datos',
      description: 'Modelar esquema de base de datos para productos y categorías',
      priority: 'ALTA',
      status: 'COMPLETADO',
      estimatedHours: 8,
      dueDate: new Date('2024-11-30'),
      projectId: inventoryProject.id,
      requirementId: req1.id,
      assignedToId: dev2.id,
      createdById: pm.id,
    },
  })

  const task3 = await prisma.task.upsert({
    where: { id: 'task-3' },
    update: {},
    create: {
      id: 'task-3',
      title: 'Desarrollar Reportes',
      description: 'Implementar generador de reportes con filtros',
      priority: 'MEDIA',
      status: 'POR_HACER',
      estimatedHours: 20,
      dueDate: new Date('2024-12-20'),
      projectId: inventoryProject.id,
      requirementId: req2.id,
      assignedToId: dev1.id,
      createdById: pm.id,
    },
  })

  const task4 = await prisma.task.upsert({
    where: { id: 'task-4' },
    update: {},
    create: {
      id: 'task-4',
      title: 'API de Cursos',
      description: 'Desarrollar endpoints para gestión de cursos',
      priority: 'ALTA',
      status: 'EN_REVISION',
      estimatedHours: 24,
      dueDate: new Date('2024-12-10'),
      projectId: elearningProject.id,
      requirementId: req3.id,
      assignedToId: dev2.id,
      createdById: pm.id,
    },
  })

  const task5 = await prisma.task.upsert({
    where: { id: 'task-5' },
    update: {},
    create: {
      id: 'task-5',
      title: 'Interfaz de Usuario de Cursos',
      description: 'Crear componentes React para gestión de cursos',
      priority: 'MEDIA',
      status: 'EN_PROGRESO',
      estimatedHours: 32,
      dueDate: new Date('2024-12-25'),
      projectId: elearningProject.id,
      requirementId: req3.id,
      assignedToId: dev1.id,
      createdById: pm.id,
    },
  })

  console.log('Database seeded successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })