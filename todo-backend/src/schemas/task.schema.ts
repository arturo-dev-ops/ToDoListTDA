import { z } from 'zod';

// Valida :id en rutas como /tasks/:id
export const taskIdParamSchema = z.object({
    id: z
        .coerce
        .number(
            { error: 'El ID debe ser un número' }
        )
        .int('El ID debe ser un número entero')
        .positive('El ID debe ser mayor que 0'),
});

// Valida query opcional en GET /tasks?completed=true|false
export const listTasksQuerySchema = z.object({
    completed: z
        .enum(['true', 'false'],
            {
                error: "El parámetro 'completed' debe ser 'true' o 'false'",
            }
        )
    .optional()
    .transform((val) => (val === undefined ? undefined : val === 'true')),
});

// Valida POST /tasks
export const createTaskSchema = z.object({
    title: z
        .string(
            { error: 'El campo title es obligatorio' }
        )
        .trim()
        .min(1, 'El campo title no puede estar vacío')
        .max(255, 'El campo title es demasiado largo'),
    completed: z.boolean(
        { error: 'El campo completed es obligatorio' }
    ).optional().default(false),
});

// Valida PUT /tasks/:id
export const putTaskSchema = z.object({
    title: z
        .string(
            { error: 'El campo title es obligatorio' }
        )
        .trim()
        .min(1, 'El campo title no puede estar vacío')
        .max(255, 'El campo title es demasiado largo'),
    completed: z
        .boolean(
            { error: 'El campo completed es obligatorio' }
        ),
});

// Valida PATCH /tasks/:id
export const patchTaskSchema = z.object({
    title: z
        .string(
            { error: 'El campo title es obligatorio' }
        )
        .trim()
        .min(1, 'El campo title no puede estar vacío')
        .max(255, 'El campo title es demasiado largo')
        .optional(),
    completed: z
        .boolean(
            { error: 'El campo completed es obligatorio' }
        )
        .optional(),
    }
)
    .refine(
        (data) => Object.keys(data).length > 0,
            { message: 'Debes enviar al menos un campo válido (title o completed)' }
    );

// Valida el delete de /tasks/:id, aunque no hay body, se puede usar para validar el id en la ruta
export const deleteTaskSchema = z.object({
    id: z
        .coerce
        .number(
            { error: 'El ID debe ser un número' }
        )
        .int('El ID debe ser un número entero')
        .positive('El ID debe ser mayor que 0'),
});