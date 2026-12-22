import { useState, useEffect } from "react";
import type { Task } from "../types/Task";
import { getTasks } from "../services/taskService";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import { useTaskStore } from "../store/taskStore";

function Tasks() {
    const tasks = useTaskStore((state) => state.tasks);
    const setTasks = useTaskStore((state) => state.setTasks);
    const loaded = useTaskStore((state) => state.loaded);
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;

    const [loading, setLoading] = useState(!loaded);
    const [error, setError] = useState("");
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [category, setCategory] = useState("All");

    // Load JSON data if tasks have not been saved
    useEffect(() => {
        if (!loaded) {
            getTasks()
                .then((data) => {
                    setTasks(data);
                    setLoading(false);
                })
                .catch(() => {
                    setError("Unable to load tasks.");
                    setLoading(false);
                });
        }
    }, [loaded, setTasks]);

    // Add or update a task
    function saveTask(newTask: Task) {
        if (editingTask) {
            setTasks(tasks.map((task) =>
                task.id === newTask.id ? newTask : task
            ));
            setEditingTask(null);
        } else {
            setTasks([...tasks, newTask]);
        }
    }

    // Delete a task
    function deleteTask(id: number) {
        if (window.confirm("Are you sure you want to delete this task?")) {
            setTasks(tasks.filter((task) => task.id !== id));

            if (editingTask?.id === id) {
                setEditingTask(null);
            }
        }
    }

    // Change completion status
    function toggleTask(id: number) {
        setTasks(tasks.map((task) => {
            if (task.id === id) {
                return { ...task, completed: !task.completed };
            }
            return task;
        }));

        if (editingTask?.id === id) {
            setEditingTask({
                ...editingTask,
                completed: !editingTask.completed
            });
        }
    }

    // Select a task to edit
    function editTask(task: Task) {
        setEditingTask(task);
        window.scrollTo(0, 0);
    }

    // Search and filter tasks
    const filteredTasks = tasks.filter((task) => {
        const searchTerm = search.trim().toLowerCase();

        const matchesSearch =
            task.title.toLowerCase().includes(searchTerm) ||
            task.category.toLowerCase().includes(searchTerm) ||
            task.priority.toLowerCase().includes(searchTerm);

        if (category !== "All" && task.category !== category) {
            return false;
        }
        if (status === "Completed") {
            return matchesSearch && task.completed;
        }

        if (status === "Pending") {
            return matchesSearch && !task.completed;
        }

        return matchesSearch;
    });

    return (
        <main>
            <h1>My Tasks</h1>
            <div className="task-summary">
                <p>Total Tasks: {totalTasks}</p>
                <p>Completed: {completedTasks}</p>
                <p>Pending: {pendingTasks}</p>
            </div>

            {loading && <p>Loading tasks...</p>}
            {error && <p role="alert">{error}</p>}

            {!loading && !error && (
                <TaskForm
                    key={editingTask ? editingTask.id : "new"}
                    onAdd={saveTask}
                    editingTask={editingTask || undefined}
                />
            )}

            {editingTask && (
                <div>
                    <p>Currently editing: {editingTask.title}</p>
                    <button onClick={() => setEditingTask(null)}>
                        Cancel Edit
                    </button>
                </div>
            )}

            <div className="filters">
                <label htmlFor="search">Search Tasks</label>
                <input
                    id="search"
                    type="text"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />

                <label htmlFor="status">Filter by Status</label>
                <select
                    id="status"
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                >
                    <option value="All">All Tasks</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                </select>
                <label htmlFor="categoryFilter">Filter by Category</label>
                <select
                    id="categoryFilter"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                >
                    <option value="All">All Categories</option>
                    <option value="University">University</option>
                    <option value="Personal">Personal</option>
                    <option value="Fitness">Fitness</option>
                </select>
            </div>

            {!loading && !error && filteredTasks.length === 0 && (
                <p>
                    {tasks.length === 0
                        ? "You have no tasks. Add a task to get started."
                        : "No tasks match your search or filters."}
                </p>
            )}

            {filteredTasks.map((task) => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onDelete={deleteTask}
                    onToggle={toggleTask}
                    onEdit={editTask}
                />
            ))}
        </main>
    );
}

export default Tasks;