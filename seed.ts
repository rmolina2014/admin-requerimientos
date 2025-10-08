import { db } from './src/lib/db'

async function main() {
  // Create users
  const admin = await db.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Administrador',
      role: 'ADMIN'
    }
  })

  const developer1 = await db.user.upsert({
    where: { email: 'dev1@example.com' },
    update: {},
    create: {
      email: 'dev1@example.com',
      name: 'Ana García',
      role: 'DEVELOPER'
    }
  })

  const developer2 = await db.user.upsert({
    where: { email: 'dev2@example.com' },
    update: {},
    create: {
      email: 'dev2@example.com',
      name: 'Carlos Rodríguez',
      role: 'DEVELOPER'
    }
  })

  // Create projects
  const project1 = await db.project.create({
    data: {
      name: 'Sistema de Gestión de Inventarios',
      description: 'Sistema completo para la gestión de inventarios de una tienda minorista',
      status: 'IN_PROGRESS',
      createdById: admin.id
    }
  })

  const project2 = await db.project.create({
    data: {
      name: 'Plataforma de E-learning',
      description: 'Plataforma educativa con cursos en línea y gestión de estudiantes',
      status: 'PLANNING',
      createdById: admin.id
    }
  })

  // Create requirements
  const req1 = await db.requirement.create({
    data: {
      title: 'Gestión de Usuarios y Autenticación',
      description: 'El sistema debe permitir el registro de usuarios, inicio de sesión, gestión de perfiles y control de acceso basado en roles.',
      category: 'Autenticación',
      acceptanceCriteria: 'Los usuarios pueden registrarse con email y contraseña, iniciar sesión, recuperar contraseña y los administradores pueden gestionar roles.',
      priority: 'HIGH',
      projectId: project1.id,
      status: 'APPROVED',
      startDate: new Date('2025-01-15'),
      endDate: new Date('2025-02-15')
    }
  })

  const req2 = await db.requirement.create({
    data: {
      title: 'Control de Stock en Tiempo Real',
      description: 'El sistema debe mostrar y actualizar el inventario en tiempo real, incluyendo notificaciones de stock bajo.',
      category: 'Inventario',
      acceptanceCriteria: 'El stock se actualiza automáticamente con cada venta, muestra alertas cuando el stock está bajo y genera reportes de inventario.',
      priority: 'URGENT',
      projectId: project1.id,
      status: 'APPROVED',
      startDate: new Date('2025-02-01'),
      endDate: new Date('2025-03-01')
    }
  })

  const req3 = await db.requirement.create({
    data: {
      title: 'Gestión de Cursos y Lecciones',
      description: 'Los instructores deben poder crear cursos, subir contenido lección por lección y organizar el material educativo.',
      category: 'Contenido',
      acceptanceCriteria: 'Los instructores pueden crear cursos con múltiples lecciones, subir videos, documentos y cuestionarios.',
      priority: 'MEDIUM',
      projectId: project2.id,
      status: 'PENDING',
      startDate: new Date('2025-03-01'),
      endDate: new Date('2025-04-15')
    }
  })

  // Create tasks
  await db.task.createMany({
    data: [
      {
        title: 'Diseñar base de datos de usuarios',
        description: 'Crear el esquema de la base de datos para usuarios, roles y permisos',
        priority: 'HIGH',
        status: 'COMPLETED',
        projectId: project1.id,
        requirementId: req1.id,
        assigneeId: developer1.id,
        estimatedHours: 8
      },
      {
        title: 'Implementar API de autenticación',
        description: 'Crear endpoints para registro, login y gestión de sesiones',
        priority: 'HIGH',
        status: 'IN_PROGRESS',
        projectId: project1.id,
        requirementId: req1.id,
        assigneeId: developer2.id,
        estimatedHours: 12
      },
      {
        title: 'Desarrollar interfaz de login',
        description: 'Crear formulario de login y registro con validaciones',
        priority: 'MEDIUM',
        status: 'TODO',
        projectId: project1.id,
        requirementId: req1.id,
        assigneeId: developer1.id,
        estimatedHours: 6
      },
      {
        title: 'Implementar sistema de notificaciones de stock',
        description: 'Crear sistema que envía alertas cuando el stock está por debajo del mínimo',
        priority: 'URGENT',
        status: 'IN_PROGRESS',
        projectId: project1.id,
        requirementId: req2.id,
        assigneeId: developer2.id,
        estimatedHours: 10
      },
      {
        title: 'Crear dashboard de inventario',
        description: 'Interfaz principal para visualizar y gestionar el inventario',
        priority: 'HIGH',
        status: 'TODO',
        projectId: project1.id,
        requirementId: req2.id,
        assigneeId: developer1.id,
        estimatedHours: 15
      }
    ]
  })

  // Create project assignments
  await db.projectAssignment.createMany({
    data: [
      {
        userId: developer1.id,
        projectId: project1.id,
        role: 'Frontend Developer'
      },
      {
        userId: developer2.id,
        projectId: project1.id,
        role: 'Backend Developer'
      },
      {
        userId: developer1.id,
        projectId: project2.id,
        role: 'Full Stack Developer'
      }
    ]
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })