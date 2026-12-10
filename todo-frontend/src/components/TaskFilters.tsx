import type { TaskFilter } from '../services/tasks.api.ts';

interface TaskFiltersProps {
    currentFilter: TaskFilter;
    onChangeFilter: (filter: TaskFilter) => void;
    totalCount: number;
}

const FILTER_OPTIONS: { value: TaskFilter; label: string }[] = [
    { value: 'all', label: 'Todas' },
    { value: 'active', label: 'Pendientes' },
    { value: 'completed', label: 'Completadas' },
];

export function TaskFilters(
    {
        currentFilter,
        onChangeFilter,
        totalCount,
    } : TaskFiltersProps) {
    return (
        <div className="task-filters">
            <div role="group" aria-label="Filtrar tareas">
                {
                    FILTER_OPTIONS.map((option) => (
                    <button
                        key={option.value}
                        type="button"
                        onClick={() => onChangeFilter(option.value)}
                        aria-pressed={currentFilter === option.value}
                        className={currentFilter === option.value ? 'active' : ''}
                    >
                        { option.label }
                    </button>
                    ))
                }
            </div>
            <span className="task-count">
                        {totalCount} {
                            totalCount === 1 ? 'tarea' : 'tareas'
                        }
            </span>
        </div>
    );
}