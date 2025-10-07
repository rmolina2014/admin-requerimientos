# Sistema de Gestión de Requerimientos

Una aplicación completa para la gestión de proyectos de software, requerimientos funcionales y asignación de tareas mediante un tablero Kanban.

## 🚀 Características Principales

### Dashboard Minimalista y Moderno
- ✅ Diseño limpio con Tailwind CSS y componentes shadcn/ui
- ✅ Interfaz responsive y profesional
- ✅ Paleta de colores grises minimalista
- ✅ Navegación intuitiva entre módulos

### Gestión de Proyectos
- ✅ Creación y visualización de proyectos
- ✅ Estados de proyecto: Planificación, En Progreso, Pruebas, Completado
- ✅ Contador de requerimientos y tareas por proyecto
- ✅ Modal de creación de proyectos con validación

### Sistema de Requerimientos Funcionales
- ✅ Formulario completo para requerimientos
- ✅ Campos: título, descripción, categoría, criterios de aceptación, prioridad
- ✅ Estados: Pendiente, Aprobado, Rechazado, En Progreso, Completado
- ✅ Prioridades: Baja, Media, Alta, Urgente

### Asignación de Tareas a Programadores
- ✅ Tablero Kanban con 4 columnas: Por Hacer, En Progreso, En Revisión, Completado
- ✅ Asignación de tareas a desarrolladores
- ✅ Seguimiento de prioridades y fechas de entrega
- ✅ Estimación de horas por tarea

### Base de Datos Completa
- ✅ Modelo relacional con Prisma ORM
- ✅ Usuarios con roles: Admin, Project Manager, Developer
- ✅ Relaciones entre proyectos, requerimientos y tareas
- ✅ SQLite para desarrollo fácil
- ✅ Datos de ejemplo incluidos

### API RESTful
- ✅ Endpoints completos para CRUD de proyectos, requerimientos y tareas
- ✅ Manejo de errores y validaciones
- ✅ Inclusiones de datos relacionados
- ✅ Arquitectura RESTful consistente

## 🛠️ Tecnologías Utilizadas

### Frontend
- **Next.js 15** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework CSS utilitario
- **shadcn/ui** - Componentes UI accesibles
- **Lucide React** - Iconos modernos

### Backend
- **Next.js API Routes** - API RESTful
- **Prisma ORM** - Object-Relational Mapping
- **SQLite** - Base de datos embebida

### Desarrollo
- **ESLint** - Linting de código
- **TypeScript** - Verificación de tipos

## 📁 Estructura del Proyecto

```
app_requerimientos/
├── prisma/
│   ├── schema.prisma          # Esquema de base de datos
│   └── seed.ts               # Datos de ejemplo
├── src/
│   ├── app/
│   │   ├── api/              # API Routes
│   │   │   ├── projects/     # CRUD proyectos
│   │   │   ├── requirements/ # CRUD requerimientos
│   │   │   ├── tasks/        # CRUD tareas
│   │   │   └── users/        # API usuarios
│   │   ├── globals.css       # Estilos globales
│   │   ├── layout.tsx        # Layout principal
│   │   ├── page.tsx          # Dashboard
│   │   ├── projects/         # Página proyectos
│   │   ├── requirements/     # Página requerimientos
│   │   └── tasks/            # Página Kanban
│   ├── components/
│   │   └── ui/               # Componentes shadcn/ui
│   └── lib/
│       ├── prisma.ts         # Cliente Prisma
│       └── utils.ts          # Utilidades
├── components.json           # Configuración shadcn/ui
├── package.json
└── tailwind.config.js
```

## 🗄️ Esquema de Base de Datos

### Modelo de Datos

```prisma
// Usuarios con roles
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  role      UserRole @default(DEVELOPER)
  // Relaciones con proyectos, requerimientos y tareas
}

// Proyectos
model Project {
  id          String        @id @default(cuid())
  name        String
  description String?
  status      ProjectStatus @default(PLANIFICACION)
  // Relaciones con requerimientos y tareas
}

// Requerimientos funcionales
model Requirement {
  id                String             @id @default(cuid())
  title             String
  description       String?
  category          String?
  acceptanceCriteria String?
  priority          RequirementPriority @default(MEDIA)
  status            RequirementStatus   @default(PENDIENTE)
  // Relaciones con proyecto y tareas
}

// Tareas del Kanban
model Task {
  id             String       @id @default(cuid())
  title          String
  description    String?
  priority       TaskPriority @default(MEDIA)
  status         TaskStatus   @default(POR_HACER)
  estimatedHours Float?
  dueDate        DateTime?
  // Relaciones con proyecto, requerimiento, asignado y creador
}
```

### Enums Disponibles

```typescript
// Roles de usuario
enum UserRole {
  ADMIN
  PROJECT_MANAGER
  DEVELOPER
}

// Estados de proyecto
enum ProjectStatus {
  PLANIFICACION
  EN_PROGRESO
  PRUEBAS
  COMPLETADO
}

// Estados de requerimiento
enum RequirementStatus {
  PENDIENTE
  APROBADO
  RECHAZADO
  EN_PROGRESO
  COMPLETADO
}

// Prioridades
enum RequirementPriority, TaskPriority {
  BAJA
  MEDIA
  ALTA
  URGENTE
}

// Estados del Kanban
enum TaskStatus {
  POR_HACER
  EN_PROGRESO
  EN_REVISION
  COMPLETADO
}
```

## 🔌 API Endpoints

### Proyectos
- `GET /api/projects` - Listar todos los proyectos
- `POST /api/projects` - Crear nuevo proyecto
- `GET /api/projects/[id]` - Obtener proyecto específico
- `PUT /api/projects/[id]` - Actualizar proyecto
- `DELETE /api/projects/[id]` - Eliminar proyecto

### Requerimientos
- `GET /api/requirements` - Listar requerimientos (con filtro opcional por proyecto)
- `POST /api/requirements` - Crear requerimiento
- `GET /api/requirements/[id]` - Obtener requerimiento específico
- `PUT /api/requirements/[id]` - Actualizar requerimiento
- `DELETE /api/requirements/[id]` - Eliminar requerimiento

### Tareas
- `GET /api/tasks` - Listar tareas (con filtros opcionales)
- `POST /api/tasks` - Crear tarea
- `GET /api/tasks/[id]` - Obtener tarea específica
- `PUT /api/tasks/[id]` - Actualizar tarea
- `DELETE /api/tasks/[id]` - Eliminar tarea

### Usuarios
- `GET /api/users` - Listar todos los usuarios
- `POST /api/users` - Crear usuario

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js 18+
- npm o yarn

### Instalación

1. **Clonar e instalar dependencias:**
```bash
cd app_requerimientos
npm install
```

2. **Configurar base de datos:**
```bash
# Generar cliente Prisma
npx prisma generate

# Ejecutar migraciones
npx prisma migrate dev --name init

# (Opcional) Cargar datos de ejemplo
npx tsx prisma/seed.ts
```

3. **Ejecutar aplicación:**
```bash
npm run dev
```

4. **Acceder a la aplicación:**
   - Dashboard: http://localhost:3000
   - Proyectos: http://localhost:3000/projects
   - Requerimientos: http://localhost:3000/requirements
   - Tareas Kanban: http://localhost:3000/tasks

## 📊 Datos de Ejemplo

La aplicación incluye datos de ejemplo:

### Usuarios
- **Admin**: admin@example.com (ADMIN)
- **Project Manager**: pm@example.com (PROJECT_MANAGER)
- **Developer 1**: dev1@example.com (DEVELOPER)
- **Developer 2**: dev2@example.com (DEVELOPER)

### Proyectos
1. **Sistema de Inventarios** (EN_PROGRESO)
2. **Plataforma E-learning** (PRUEBAS)

### Requerimientos (3 total)
- Gestión de Productos (ALTA, APROBADO)
- Reportes de Inventario (MEDIA, EN_PROGRESO)
- Sistema de Cursos (ALTA, APROBADO)

### Tareas (5 total)
- API de Productos (ALTA, EN_PROGRESO)
- Diseño de Base de Datos (ALTA, COMPLETADO)
- Desarrollo de Reportes (MEDIA, POR_HACER)
- API de Cursos (ALTA, EN_REVISION)
- Interfaz de Cursos (MEDIA, EN_PROGRESO)

## 🔧 Guía de Modificaciones

### Agregar Nuevos Campos

1. **Actualizar esquema Prisma:**
```prisma
model Project {
  // ... campos existentes
  budget     Float?
  startDate  DateTime?
  endDate    DateTime?
}
```

2. **Generar nueva migración:**
```bash
npx prisma migrate dev --name add-project-fields
```

3. **Actualizar tipos TypeScript:**
```typescript
interface Project {
  // ... campos existentes
  budget?: number
  startDate?: string
  endDate?: string
}
```

4. **Actualizar componentes UI:**
```tsx
// Agregar campos al formulario
<div className="grid grid-cols-4 items-center gap-4">
  <label htmlFor="budget">Presupuesto</label>
  <Input
    id="budget"
    type="number"
    value={formData.budget}
    onChange={(e) => handleInputChange('budget', e.target.value)}
  />
</div>
```

### Agregar Nuevos Estados

1. **Actualizar enum en schema.prisma:**
```prisma
enum ProjectStatus {
  PLANIFICACION
  EN_PROGRESO
  PRUEBAS
  COMPLETADO
  CANCELADO  // Nuevo estado
}
```

2. **Actualizar lógica de colores:**
```typescript
const getStatusColor = (status: string) => {
  switch (status) {
    // ... casos existentes
    case 'CANCELADO':
      return 'bg-red-100 text-red-800'
  }
}
```

### Crear Nuevos Endpoints API

1. **Crear archivo de ruta:**
```typescript
// src/app/api/projects/[id]/tasks/route.ts
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Lógica para obtener tareas de un proyecto
}
```

2. **Actualizar cliente:**
```typescript
const response = await fetch(`/api/projects/${projectId}/tasks`)
```

### Personalizar Estilos

1. **Variables CSS en globals.css:**
```css
:root {
  --primary: 220 89% 56%; /* Azul personalizado */
}
```

2. **Clases Tailwind personalizadas:**
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'brand': 'hsl(var(--primary))',
      }
    }
  }
}
```

## 🎯 Próximas Mejoras Sugeridas

### Funcionalidades
- [ ] Autenticación real con NextAuth.js
- [ ] Notificaciones en tiempo real
- [ ] Exportación de reportes (PDF/Excel)
- [ ] Integración con Git (commits por tarea)
- [ ] Sistema de comentarios en tareas
- [ ] Adjuntos de archivos
- [ ] Time tracking
- [ ] Dashboard con métricas avanzadas

### Mejoras Técnicas
- [ ] Tests unitarios e integración
- [ ] CI/CD pipeline
- [ ] Dockerización
- [ ] API GraphQL alternativa
- [ ] Caché Redis
- [ ] Logs estructurados
- [ ] Monitoreo y alertas

### UX/UI
- [ ] Tema oscuro
- [ ] Modo offline
- [ ] Drag & drop en Kanban
- [ ] Filtros y búsqueda avanzada
- [ ] Vista calendario
- [ ] Notificaciones push

## 📝 Licencia

Este proyecto es de uso educativo y puede ser modificado libremente para fines de aprendizaje y desarrollo.

## 🤝 Contribución

Para contribuir:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

**Desarrollado con ❤️ usando Next.js, TypeScript y Prisma**
