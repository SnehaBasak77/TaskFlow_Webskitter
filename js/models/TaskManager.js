
import Task from "./Task.js";
import StorageService from "../services/StorageService.js";

export default class TaskManager {

    constructor() {
        this.tasks = StorageService.getTasks().map(
            task => new Task(task)
        );
    }

    getAllTasks() {
        return this.tasks;
    }

    getTaskById(id) {
        return this.tasks.find(task => task.id === id);
    }

    addTask(data) {
        const task = new Task(data);
        this.tasks.push(task);
        this.save();
        return task;
    }

    updateTask(id, updatedData) {
        const task = this.getTaskById(id);

        if (!task) {
            throw new Error("Task not found");
        }

        Object.assign(task, updatedData);
        task.updatedAt = new Date().toISOString();

        this.save();
        return task;
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(
            task => task.id !== id
        );

        this.save();
    }

    toggleTask(id) {
        const task = this.getTaskById(id);

        if (!task) {
            throw new Error("Task not found");
        }

        task.toggleComplete();
        this.save();
    }

    save() {
        const success = StorageService.saveTasks(this.tasks);

        if (!success) {
            throw new Error("Could not save tasks.");
        }
    }
}
