import 'dotenv/config';
import cors from 'cors';
import express, {
    type Request,
    type Response,
    type NextFunction
} from 'express';
import { prisma } from './lib/prisma.js';
import tasksRouter from './routes/tasks.routes.js';

const app = express();
const PORT = process.env.PORT ?? 3000;
// por defecto 3000 si no se especifica en .env

// Configuración de CORS
const allowedOrigins = new Set([
    'http://localhost:5173', // vite
    'http://127.0.0.1:5173',
    'http://localhost:3000'
]);

app.use(cors(
    {
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.has(origin)) {
                return callback(null, true);
            }
            return callback(new Error(`Origen no permitido por CORS: ${origin}`));
        },
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type'],
    }
));
app.use(express.json());

app.get('/', (_req, res) => {
    res.status(200).json(
        { message: 'Servidor HTTP 200 OK' }
    );
});

// Endpoint de comprobación de estado y conexión a la base de datos
app.get('/health', async (_req, res) => {
    try {
    const totalTasks = await prisma.tareas.count();
        res.json(
            {
                status: 'ok',
                database: 'connected',
                totalTasks
            }
        );
    } catch (error) {
        console.error('Error en /health en el estado de la base de datos y las tareas:', error);
        res.status(500).json
        (
            {
                status: 'error',
                message: 'Sin conexión a MySQL'
            }
        );
    }
});

// Rutas de tareas
app.use('/tasks', tasksRouter);

// Middleware para manejar rutas no encontradas
app.use((req: Request, res: Response) => {
    res.status(404).json(
        {
            error: 'Ruta no encontrada',
            method: req.method,
            path: req.originalUrl
        }
    );
});

// Middleware de manejo de errores de configuración de CORS y errores de servidor
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    if (
        typeof err === 'object' &&
        err !== null &&
        'type' in err &&
        (err as { type?: unknown }).type === 'entity.parse.failed'
    ) {
        return res.status(400).json(
            { error: 'JSON inválido en la solicitud' }
        );
    }
    if (err instanceof Error && err.message.startsWith('Origen no permitido por CORS')) {
        console.error('Error en el servidor:', err);
        return res.status(403).json(
            { error: err.message }
        );
    }
    console.error('Error en el servidor:', err);
    res.status(500).json(
        { error: 'Error interno del servidor' }
    );
});


app.listen(PORT, () => {
    console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});