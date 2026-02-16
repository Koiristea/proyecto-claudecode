# CLAUDE.md — App de Cursos (Guía completa)

## 0) Objetivo general

Crear una app de cursos con:

- Cursos, lecciones, progreso, quizzes
- Dashboard de usuario
- Panel admin básico
- Pagos/suscripción con Stripe

Debe incluir:

- Refactors repetitivos en múltiples archivos
- Endpoints, componentes y rutas siguiendo patrones existentes
- Corrección de bugs con reproducción y fix
- Migraciones pequeñas (API, nombres, estructura)
- Actualizar dependencias y configuración
- Generar pruebas y corregir fallos

---

## 1) Stack y entorno

- Next.js (App Router)
- TypeScript estricto
- Tailwind CSS
- MongoDB + Mongoose
- Stripe

---

## 2) Convenciones obligatorias

- Server Components por defecto
- “use client” solo cuando sea necesario
- Rutas API siempre en /app/api/\*
- Validaciones con Zod cuando aplique
- Manejo de errores en todas las rutas y acciones
- Mantener consistencia con estilos y patrones actuales
- Evitar duplicación de componentes

---

## 3) Estructura deseada (rutas UI)

- /app/courses
- /app/courses/[id]
- /app/dashboard
- /app/admin

---

## 4) Endpoints mínimos

- /app/api/courses
- /app/api/lessons
- /app/api/progress

Sigue el patrón de /app/api/lead

---

## 5) Componentes UI requeridos

- CourseCard (listado de cursos)
- LessonList (lista de lecciones)
- ProgressBar (progreso del usuario)

Los estilos deben seguir los de /components existentes.

---

## 6) Refactors repetitivos (obligatorio)

- Unificar botones repetidos en un componente base común
- Unificar cards repetidas en un CardBase reutilizable

---

## 7) Migraciones pequeñas (obligatorio)

- Renombrar LessonProgress → CourseProgress
- Mover la lógica de progreso a /libs/progress
- Actualizar imports y referencias

---

## 8) Bug reproducido (obligatorio)

Bug: “El progreso no se guarda al completar una lección”.

- Reproducir
- Diagnosticar causa
- Corregir
- Explicar fix

---

## 9) Dependencias y configuración

- Actualizar dependencias principales
- Ajustar configuración Next.js si es necesario
- Añadir librería de charts para dashboard (si aplica)

---

## 10) Tests

- Generar tests para endpoints de cursos y progreso
- Ejecutar tests
- Corregir fallos
- Dejar tests pasando

---

## 11) Orden de trabajo

1. Analizar estructura actual
2. Crear rutas UI
3. Crear endpoints
4. Crear componentes
5. Refactors repetitivos
6. Migraciones
7. Bug fix
8. Actualizar deps/config
9. Tests + fixes

---

## 12) Salida esperada

- Código funcional
- Endpoints operativos
- Rutas navegables
- Tests pasando
- Reporte breve de cambios
