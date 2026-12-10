import { useState, type FormEvent } from 'react';

interface TaskFormProps {
    onCreate: (title: string) => Promise<void>;
    disabled?: boolean;
}

export function TaskForm({ onCreate, disabled = false }: TaskFormProps) {
    const [title, setTitle] = useState('');
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const trimmed = title.trim();
        if (!trimmed || submitting || disabled) return;

        try {
            setSubmitting(true);
            await onCreate(trimmed);
            setTitle('');
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Nueva tarea..."
                maxLength={255}
                disabled={disabled || submitting}
                aria-label="Título de la nueva tarea"
            />
            <button type="submit" disabled={disabled || submitting || !title.trim()}>
                {submitting ? 'Añadiendo...' : 'Añadir'}
            </button>
        </form>
    );
}