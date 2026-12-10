import { useEffect, useState } from 'react';
import { TaskFilters } from './components/TaskFilters';
import { TaskForm } from './components/TaskForm';
import { TaskItem } from './components/TaskItem';
import {
    createTask,
    deleteTask,
    getTasks,
    patchTask,
    type TaskFilter,
} from './services/tasks.api';
import type { Task } from './types/task';
import './App.css';

export function App() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<TaskFilter>('all');
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function fetchTasks() {
        setLoading(true);
        setError(null);

        try {
            const data = await getTasks(filter);
            if (!cancelled) {
            setTasks(data);
            }
        } catch (err) {
            if (!cancelled) {
            setError(
                err instanceof Error ? err.message : 'No se pudieron cargar las tareas'
            );
            }
        } finally {
            if (!cancelled) {
            setLoading(false);
            }
        }
        }

        void fetchTasks();

        return () => {
            cancelled = true;
        };
    },[filter]);

    async function handleCreateTask(title: string) {
        setError(null);
        const created = await createTask({ title });

        if (filter === 'completed') {
            setFilter('all');
            return;
        }

        setTasks((prev) => [...prev, created]);
    }

    async function handleToggleCompleted(task: Task) {
        setError(null);
        const updated = await patchTask(task.id, { completed: !task.completed });

        if (filter === 'all') {
        setTasks((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
        } else {
        setTasks((prev) => prev.filter((item) => item.id !== updated.id));
        }
    }

    async function handleUpdateTitle(id: number, title: string) {
        setError(null);
        const updated = await patchTask(id, { title });
        setTasks((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    }

    async function handleDeleteTask(id: number) {
        setError(null);
        await deleteTask(id);
        setTasks((prev) => prev.filter((item) => item.id !== id));
    }

    return (
        <main className="app-container">
        <header className="app-header">
            <h1>ToDoListTDA</h1>
        </header>

        <TaskForm onCreate={handleCreateTask} disabled={loading} />

        <TaskFilters
            currentFilter={filter}
            onChangeFilter={setFilter}
            totalCount={tasks.length}
        />

        {error && (
            <div role="alert" className="error-banner">
                {error}
            </div>
        )}

        {loading ? (
            <p className="status-text">Cargando tareas...</p>
        ) : tasks.length === 0 ? (
            <p className="status-text">No hay tareas para este filtro.</p>
        ) : (
            <ul className="task-list">
            {tasks.map((task) => (
                <TaskItem
                key={task.id}
                task={task}
                onToggleCompleted={handleToggleCompleted}
                onUpdateTitle={handleUpdateTitle}
                onDelete={handleDeleteTask}
                />
            ))}
            </ul>
        )}
        </main>
    );
}

export default App;