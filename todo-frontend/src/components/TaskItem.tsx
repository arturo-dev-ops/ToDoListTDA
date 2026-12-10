import { useState, type FormEvent } from 'react';
import type { Task } from '../types/task';

interface TaskItemProps {
    task: Task;
    onToggleCompleted: (task: Task) => Promise<void>;
    onUpdateTitle: (id: number, title: string) => Promise<void>;
    onDelete: (id: number) => Promise<void>;
}

export function TaskItem ({
        task,
        onToggleCompleted,
        onUpdateTitle,
        onDelete,
    }: TaskItemProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [draftTitle, setDraftTitle] = useState(task.title);
    const [busy, setBusy] = useState(false);
    
    async function handleToggle() {
        if (busy) return;
        try {
            setBusy(true);
            await onToggleCompleted(task);
        } finally {
            setBusy(false);
        }
    }
    
    async function handleSaveEdit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const trimmed = draftTitle.trim();
        if (!trimmed || busy) return;
        
        if (trimmed === task.title) {
            setIsEditing(false);
            return;
        }
        
        try {
            setBusy(true);
            await onUpdateTitle(task.id, trimmed);
            setIsEditing(false);
        } finally {
            setBusy(false);
        }
    }

    function handleCancelEdit() {
        setDraftTitle(task.title);
        setIsEditing(false);
    }

    async function handleRemove() {
        if (busy) return;
        try {
            setBusy(true);
            await onDelete(task.id);
        } finally {
            setBusy(false);
        }
    }

    return (
        <li className={`task-item ${task.completed ? 'completed' : ''}`}>
        <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggle}
            disabled={busy || isEditing}
            aria-label={`Marcar "${task.title}" como completada`}
        />
        
        {
            isEditing ? (
                <form onSubmit={handleSaveEdit} className="edit-form">
                    <input
                        type="text"
                        value={draftTitle}
                        onChange={(e) => setDraftTitle(e.target.value)}
                        maxLength={255}
                        disabled={busy}
                        autoFocus
                        aria-label="Editar título de la tarea"
                    />
                    <button type="submit" disabled={busy || !draftTitle.trim()}>
                        Guardar
                    </button>
                    <button type="button" onClick={handleCancelEdit} disabled={busy}>
                        Cancelar
                    </button>
                </form>
            ) : (
                <>
                <span className="task-title">{task.title}</span>
                    <div className="task-actions">
                        <button
                            type="button"
                            onClick={
                                () => {
                                    setDraftTitle(task.title);
                                    setIsEditing(true);
                                }
                            }
                            disabled={busy}
                        >
                        Editar
                        </button>
                        <button type="button" onClick={handleRemove} disabled={busy}>
                        Eliminar
                        </button>
                    </div>
                </>
            )
        }
        </li>
    );
}