export interface Task {
    id: number;
    title: string;
    completed: boolean;
    createdAt: string;
}

export interface CreateTaskInput {
    title: string;
    completed?: boolean;
}

export interface UpdateTaskInput {
    title?: string;
    completed?: boolean;
}

export interface ApiErrorResponse {
    error: string;
    details?: Record<string, string[]>;
}