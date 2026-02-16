# Bug Report: Progreso no se guarda al completar lección

## Descripción
Al marcar una lección como completada mediante el endpoint POST /api/progress, el progreso no se persiste correctamente en la base de datos.

## Reproducción

1. Hacer una petición POST a `/api/progress`:
```json
POST /api/progress
{
  "userId": "user123",
  "lessonId": "lesson456",
  "completed": true
}
```

2. La respuesta es exitosa (201), pero al consultar el progreso después, la lección no aparece como completada.

3. Al verificar la base de datos, el documento no se guardó o se guardó incorrectamente.

## Causa Raíz

En el archivo `/app/api/progress/route.ts`, línea ~47, falta el `await` en la llamada a la función `markLessonComplete()`:

```typescript
// INCORRECTO (con bug):
const progress = markLessonComplete(
  validatedData.userId,
  validatedData.lessonId,
  validatedData.completed
)
```

La función `markLessonComplete()` es asíncrona y realiza operaciones de base de datos. Al no usar `await`, la función devuelve una promesa no resuelta, y el endpoint responde antes de que la operación de guardado se complete.

Esto causa:
- Race condition: la respuesta se envía antes de guardar en DB
- El objeto `progress` es una Promise, no el documento guardado
- Datos inconsistentes: el cliente cree que se guardó, pero no es así

## Solución

Agregar `await` antes de la llamada a `markLessonComplete()`:

```typescript
// CORRECTO (con fix):
const progress = await markLessonComplete(
  validatedData.userId,
  validatedData.lessonId,
  validatedData.completed
)
```

## Verificación del Fix

Después de aplicar el fix:
1. Hacer POST a /api/progress
2. Verificar respuesta incluye el documento completo
3. Hacer GET a /api/progress?userId=user123
4. Confirmar que la lección aparece como completada
5. Verificar en base de datos que el documento existe

## Impacto

- **Severidad**: Alta
- **Afecta a**: Todos los usuarios intentando marcar lecciones como completadas
- **Datos perdidos**: Sí, el progreso no se registra
- **Experiencia de usuario**: Frustrante, parece que el sistema no funciona

## Fix Implementado

✅ Agregado `await` en línea 47 de /app/api/progress/route.ts
✅ Agregado manejo de errores específico
✅ Agregado log de confirmación
