import { useState } from "react";
import type { FormEvent } from "react";
import type { Task } from "../types/Task";

interface TaskFormProps {
    onAdd: (task: Task) => void;
    editingTask?: Task;
}

function TaskForm({ onAdd, editingTask }: TaskFormProps) {
    const [title, setTitle] = useState(editingTask?.title || "");
    const [category, setCategory] = useState(editingTask?.category || "");
    const [priority, setPriority] = useState(editingTask?.priority || "");
    const [error, setError] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (title.trim().length < 3) {
            setError("Title must contain at least 3 characters.");
            return;
        }

        if (category === "") {
            setError("Please select a category.");
            return;
        }

        if (priority === "") {
            setError("Please select a priority.");
            return;
        }

        const newTask: Task = {
            id: editingTask ? editingTask.id : Date.now(),
            title: title.trim(),
            category: category,
            priority: priority,
            completed: editingTask ? editingTask.completed : false
        };

        onAdd(newTask);

        setTitle("");
        setCategory("");
        setPriority("");
        setError("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>{editingTask ? "Edit Task" : "Add New Task"}</h2>

            <label htmlFor="title">Task Title</label>
            <input
                id="title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
            />

            <label htmlFor="category">Category</label>
            <select
                id="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
            >
                <option value="">Select category</option>
                <option value="University">University</option>
                <option value="Personal">Personal</option>
                <option value="Fitness">Fitness</option>
            </select>

            <label htmlFor="priority">Priority</label>
            <select
                id="priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
            >
                <option value="">Select priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
            </select>

            {error && <p role="alert">{error}</p>}

            <button type="submit">
                {editingTask ? "Save Changes" : "Add Task"}
            </button>
        </form>
    );
}

export default TaskForm;