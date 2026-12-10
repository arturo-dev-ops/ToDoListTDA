import { Router, type Request, type Response, type NextFunction } from 'express';
import { prisma } from '../lib/prisma.js';
import { z } from 'zod';
import {
    listTasksQuerySchema,
    taskIdParamSchema,
    createTaskSchema,
    putTaskSchema,
    patchTaskSchema,
    deleteTaskSchema,
} from '../schemas/task.schema.js';

const router = Router();

// Helper para detectar el error P2025 de Prisma 
// (registro no encontrado en update/delete)
function isPrismaNotFoundError(err: unknown): boolean {
    return (
        typeof err === 'object' &&
        err !== null &&
        'code' in err &&
        (err as { code?: unknown }).code === 'P2025'
    );
}

// GET /tasks
// (soporta filtro opcional ?completed=true o ?completed=false)
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
    const queryParsed = listTasksQuerySchema.safeParse(req.query);
    if (!queryParsed.success) {
        return res.status(400).json(
            {
                error: 'Parámetros de consulta no válidos',
                details: z.flattenError(queryParsed.error).fieldErrors,
            }
        );
    }

    try {
        const tasks = await prisma.tareas.findMany(
            {
                where: queryParsed.data.completed !== undefined
                    ? { completed: queryParsed.data.completed }
                    : undefined,
                orderBy: { createdAt: 'asc' },
            }
        );
        return res.status(200).json(tasks);
    } catch (error) {
        return next(error);
    }
});

// GET /tasks/:id
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
    const paramIdParsed = taskIdParamSchema.safeParse(req.params);
    if (!paramIdParsed.success) {
        return res.status(400).json(
            {
                error: 'ID de tarea no válido',
                details: z.flattenError(paramIdParsed.error).fieldErrors,
            }
        );
    }

    try {
        const task = await prisma.tareas.findUnique(
            {
                where: { id: paramIdParsed.data.id },
            }
        );
        if (!task) {
            return res.status(404).json(
                { error: 'Tarea no encontrada' }
            );
        }
        return res.status(200).json(task);
    } catch (error) {
        return next(error);
    }
});

// POST /tasks
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
    const bodyParsed = createTaskSchema.safeParse(req.body);
    if (!bodyParsed.success) {
        return res.status(400).json(
            {
                error: 'Datos de entrada no válidos',
                details: z.flattenError(bodyParsed.error).fieldErrors,
            }
        );
    }

    try {
        const createdTask = await prisma.tareas.create(
            {
                data: bodyParsed.data
            }
        );
        return res.status(201).json(createdTask);
    } catch (error) {
        return next(error);
    }
});

// PUT /tasks/:id (reemplazo completo de title y completed)
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
    const paramIdParsed = taskIdParamSchema.safeParse(req.params);
    if (!paramIdParsed.success) {
        return res.status(400).json(
            {
                error: 'ID de tarea no válido',
                details: z.flattenError(paramIdParsed.error).fieldErrors,
            }
        );
    }

    const bodyParsed = putTaskSchema.safeParse(req.body);
    if (!bodyParsed.success) {
        return res.status(400).json(
            {
                error: 'Datos de actualización no válidos',
                details: z.flattenError(bodyParsed.error).fieldErrors,
            }
        );
    }

    try {
        const updatedTask = await prisma.tareas.update(
            {
                where: { id: paramIdParsed.data.id },
                data: bodyParsed.data,
            }
        );
        return res.status(200).json(updatedTask);
    } catch (error) {
        if (isPrismaNotFoundError(error)) {
            return res.status(404).json(
                { error: 'Tarea no encontrada' }
            );
        }
        return next(error);
    }
});

// PATCH /tasks/:id (actualización parcial)
router.patch('/:id', async (req: Request, res: Response, next: NextFunction) => {
    const paramIdParsed = taskIdParamSchema.safeParse(req.params);
    if (!paramIdParsed.success) {
        return res.status(400).json(
            {
                error: 'ID de tarea no válido',
                details: z.flattenError(paramIdParsed.error).fieldErrors,
            }
        );
    }

    const bodyParsed = patchTaskSchema.safeParse(req.body);
    if (!bodyParsed.success) {
        return res.status(400).json(
            {
                error: 'Datos de actualización no válidos',
                details: z.flattenError(bodyParsed.error).fieldErrors,
            }
        );
    }

    try {
        const updatedTask = await prisma.tareas.update(
            {
                where: { id: paramIdParsed.data.id },
                data: bodyParsed.data,
            }
        );
        return res.status(200).json(updatedTask);
    } catch (error) {
        if (isPrismaNotFoundError(error)) {
            return res.status(404).json(
                { error: 'Tarea no encontrada' }
            );
        }
        return next(error);
    }
});

// DELETE /tasks/:id
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
    const paramDelParsed = deleteTaskSchema.safeParse(req.params);
    if (!paramDelParsed.success) {
        return res.status(400).json(
            {
                error: 'ID de tarea no válido',
                details: z.flattenError(paramDelParsed.error).fieldErrors,
            }
        );
    }

    try {
        await prisma.tareas.delete(
            {
                where: { id: paramDelParsed.data.id },
            }
        );
        return res.status(204).send();
    } catch (error) {
        if (isPrismaNotFoundError(error)) {
            return res.status(404).json(
                { error: 'Tarea no encontrada' }
            );
        }
        return next(error);
    }
});

export default router;