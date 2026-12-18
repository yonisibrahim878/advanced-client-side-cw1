import type { Task } from "../types/Task";

interface TaskCardProps {
    task: Task;
    onDelete: (id: number) => void;
    onToggle: (id: number) => void;
    onEdit: (task: Task) => void;
}

function TaskCard({ task, onDelete, onToggle, onEdit }: TaskCardProps) {
    return (
        <div className="task-card">
            <h2>{task.title}</h2>
            <p>Category: {task.category}</p>
            <p>Priority: {task.priority}</p>
            <p>Status: {task.completed ? "Completed" : "Pending"}</p>

            <button onClick={() => onToggle(task.id)}>
                {task.completed ? "Mark as Pending" : "Mark as Complete"}
            </button>

            <button onClick={() => onEdit(task)}>
                Edit
            </button>

            <button onClick={() => onDelete(task.id)}>
                Delete
            </button>
        </div>
    );
}

export default TaskCard;