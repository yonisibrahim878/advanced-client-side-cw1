import type { Task } from "../types/Task";

export async function getTasks(): Promise<Task[]> {
    const response = await fetch(
        import.meta.env.BASE_URL + "data/tasks.json"
    );

    if (!response.ok) {
        throw new Error("Failed to load tasks");
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
        throw new Error("Invalid task data");
    }

    return data;
}