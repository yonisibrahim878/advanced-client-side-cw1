import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Task } from "../types/Task";

interface TaskStore {
    tasks: Task[];
    loaded: boolean;
    setTasks: (tasks: Task[]) => void;
}

export const useTaskStore = create<TaskStore>()(
    persist(
        (set) => ({
            tasks: [],
            loaded: false,

            setTasks: (tasks) => set({
                tasks: tasks,
                loaded: true
            })
        }),
        {
            name: "task-storage"
        }
    )
);