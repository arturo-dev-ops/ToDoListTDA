import type {
    ApiErrorResponse,
    CreateTaskInput,
    Task,
    UpdateTaskInput,
} from '../types/task.ts';

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
const TASKS_URL = `${API_BASE_URL}/tasks`;

export type TaskFilter = 'all' | 'active' | 'completed';

async function handleResponse<T>(response: Response): Promise<T> {
    if (response.status === 204) {
        return undefined as T;
    }
    const data = await response.json().catch(() => null);
    if (!response.ok) {
        const errBody = data as ApiErrorResponse | null;
        const message = errBody?.error ?? `Error HTTP ${response.status}`;
        throw new Error(message);
    }
    return data as T;
}

export async function getTasks(filter: TaskFilter = 'all'): Promise<Task[]> {
    const params = new URLSearchParams();
    if (filter === 'completed') params.set('completed', 'true');
    if (filter === 'active') params.set('completed', 'false');
    const query = params.toString();
    const url = query ? `${TASKS_URL}?${query}` : TASKS_URL;
    const response = await fetch(url);
    return handleResponse<Task[]>(response);
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
    const response = await fetch(TASKS_URL,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(input),
        }
    );
    return handleResponse<Task>(response);
}

export async function patchTask(id: number, input: UpdateTaskInput): Promise<Task> {
    const response = await fetch(`${TASKS_URL}/${id}`,
        {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(input),
        }
    );
    return handleResponse<Task>(response);
}

export async function deleteTask(id: number): Promise<void> {
    const response = await fetch(`${TASKS_URL}/${id}`,
        {
            method: 'DELETE',
        }
    );
    return handleResponse<void>(response);
}