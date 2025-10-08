# ReqManager - Sistema de Gestión de Requerimientos

Una aplicación completa para la toma de requerimientos funcionales de software y asignación de tareas a programadores, con una interfaz minimalista moderna.

**Versión 1.1.0** - Incluye sistema de fechas y exportación PDF

## ✨ Características Principales

### 📋 Gestión de Proyectos
- Creación y seguimiento de proyectos
- Estados: Planificación, En Progreso, Pruebas, Completado
- Dashboard con estadísticas en tiempo real

### 📝 Captura de Requerimientos Funcionales
- Formulario completo para requerimientos funcionales
- Campos: título, descripción, categoría, criterios de aceptación
- **🆕 Sistema de fechas**: Inicio y fin de requerimientos
- Sistema de prioridades: Baja, Media, Alta, Urgente
- Estados: Pendiente, Aprobado, Rechazado, En Progreso, Completado

### 👥 Asignación de Tareas
- Tablero Kanban con 4 columnas
- Asignación de tareas a desarrolladores
- **🆕 Seguimiento temporal**: Fechas de inicio, fin y límite
- Seguimiento de prioridades y fechas de entrega
- Estimación de horas

### 📄 Exportación a PDF
- **🆕 Generación de reportes completos** en PDF
- Incluye estadísticas, proyectos, requerimientos y tareas
- Formato profesional con numeración de páginas
- Descarga automática con fecha

### 🎨 Diseño Minimalista
- Interfaz limpia y moderna con Tailwind CSS
- Componentes shadcn/ui de alta calidad
- Diseño responsive y accesible
- Paleta de colores grises minimalista

## 🛠️ Stack Tecnológico

- **Frontend**: Next.js 15 con App Router
- **Lenguaje**: TypeScript 5
- **Estilos**: Tailwind CSS 4
- **Componentes**: shadcn/ui (New York style)
- **Base de datos**: Prisma ORM con SQLite
- **Iconos**: Lucide React
- **Estado**: React hooks y estado local

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 18+
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd reqmanager
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar la base de datos**
```bash
npm run db:push
```

4. **Poblar datos de ejemplo**
```bash
npx tsx seed.ts
```

5. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

6. **Abrir en el navegador**
```
http://localhost:3000
```

## 📁 Estructura del Proyecto

```
src/
├── app/                    # Páginas de Next.js App Router
│   ├── api/               # Endpoints de la API
│   │   ├── projects/      # API de proyectos
│   │   ├── requirements/  # API de requerimientos
│   │   └── tasks/         # API de tareas
│   ├── page.tsx           # Dashboard principal
│   └── layout.tsx         # Layout de la aplicación
├── components/            # Componentes React
│   ├── project-form.tsx   # Formulario de proyectos
│   ├── requirement-form.tsx # Formulario de requerimientos
│   ├── task-board.tsx     # Tablero Kanban
│   └── ui/               # Componentes shadcn/ui
├── lib/                  # Utilidades
│   └── db.ts            # Configuración de Prisma
└── hooks/               # Hooks personalizados
```

## 🗄️ Base de Datos

### Modelo de Datos

- **Users**: Usuarios con roles (Admin, Project Manager, Developer)
- **Projects**: Proyectos con estado y fechas
- **Requirements**: Requerimientos funcionales con prioridades
- **Tasks**: Tareas asignadas con seguimiento
- **ProjectAssignments**: Relación usuarios-proyectos

### Estados y Prioridades

**Estados de Proyecto:**
- PLANNING (Planificación)
- IN_PROGRESS (En Progreso)
- TESTING (Pruebas)
- COMPLETED (Completado)

**Prioridades:**
- LOW (Baja)
- MEDIUM (Media)
- HIGH (Alta)
- URGENT (Urgente)

## 📊 Datos de Ejemplo

La aplicación incluye datos de ejemplo para demostración:

- **2 Proyectos**: Sistema de Inventarios, Plataforma E-learning
- **3 Requerimientos**: Autenticación, Control de Stock, Gestión de Cursos
- **5 Tareas**: Asignadas a desarrolladores con diferentes estados
- **3 Usuarios**: Admin y 2 desarrolladores

## 🎯 Funcionalidades Destacadas

### Dashboard Principal
- Estadísticas en tiempo real
- Proyectos activos
- Requerimientos pendientes
- Tareas completadas

### Gestión de Proyectos
- Vista de tarjetas con información clave
- Contador de requerimientos y tareas
- Estados visualmente diferenciados

### Formularios Intuitivos
- Validación en tiempo real
- Diseño minimalista
- Autocompletado de datos
- **🆕 Selectores de fecha interactivos**

### Tablero Kanban
- Arrastrar y soltar tareas
- Filtros por estado
- Información detallada de tareas

### Sistema de Fechas Avanzado
- **🆕 Fechas de inicio y fin** para requerimientos
- **🆕 Fechas de inicio, fin y límite** para tareas
- Visualización clara en tablas
- Calendarios interactivos para selección

### Exportación Profesional
- **🆕 Generación de reportes PDF completos**
- Estadísticas del sistema
- Detalles de proyectos y requerimientos
- Información completa de tareas
- Formato profesional con paginación

## ⚡ Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Iniciar servidor de desarrollo
npm run build        # Construir para producción
npm run start        # Iniciar servidor de producción
npm run lint         # Verificar código con ESLint

# Base de datos
npm run db:push      # Aplicar cambios al schema
npm run db:studio    # Abrir Prisma Studio
npm run db:seed      # Poblar datos de ejemplo
```

## 🤝 Contribución

1. Fork del proyecto
2. Crear rama de feature (`git checkout -b feature/amazing-feature`)
3. Commit de cambios (`git commit -m 'Add amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 🎨 Diseño y UX

- **Minimalista**: Interfaz limpia sin elementos innecesarios
- **Responsive**: Adaptable a todos los dispositivos
- **Accesible**: Cumple con estándares WCAG
- **Moderno**: Diseño actual con micro-interacciones sutiles

---

Desarrollado con ❤️ para facilitar la gestión de proyectos de software
