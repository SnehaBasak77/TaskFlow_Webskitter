
const STORAGE_KEY = "taskflow_tasks";

export default class StorageService {

    static getTasks() {
        try {
            const tasks = localStorage.getItem(STORAGE_KEY);
            return tasks ? JSON.parse(tasks) : [];
        } catch (error) {
            console.error("Error loading tasks:", error);
            return [];
        }
    }

    static saveTasks(tasks) {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(tasks)
            );
            return true;
        } catch (error) {
            console.error("Error saving tasks:", error);
            return false;
        }
    }

    static clearTasks() {
        localStorage.removeItem(STORAGE_KEY);
    }
}
