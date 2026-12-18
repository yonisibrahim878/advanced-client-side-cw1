import { describe, it, expect, beforeEach } from "vitest";
import { useTaskStore } from "../store/taskStore";
import type { Task } from "../types/Task";

const sampleTask: Task = {
    id: 1,
    title: "Revise React",
    category: "University",
    priority: "High",
    completed: false
};

describe("Task Store", () => {

    beforeEach(() => {
        useTaskStore.setState({
            tasks: [],
            loaded: false
        });
    });

    it("starts with an empty task list", () => {
        expect(useTaskStore.getState().tasks).toEqual([]);
    });

    it("starts with loaded set to false", () => {
        expect(useTaskStore.getState().loaded).toBe(false);
    });

    it("sets loaded to true after loading tasks", () => {
        useTaskStore.getState().setTasks([]);
        expect(useTaskStore.getState().loaded).toBe(true);
    });

    it("stores a task correctly", () => {
        useTaskStore.getState().setTasks([sampleTask]);
        expect(useTaskStore.getState().tasks).toEqual([sampleTask]);
    });

    it("clears the task list correctly", () => {
        useTaskStore.getState().setTasks([sampleTask]);
        useTaskStore.getState().setTasks([]);
        expect(useTaskStore.getState().tasks).toEqual([]);
    });

});