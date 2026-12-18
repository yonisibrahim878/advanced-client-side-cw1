import type { Task } from "../types/Task";

export async function getTasks(): Promise<Task[]> {
    const response = await fetch(
        import.meta.env.BASE_URL + "data/tasks.json"
    );

    if (!response.ok) {
        throw new Error("Failed to load tasks");
    }

    return response.json();
}