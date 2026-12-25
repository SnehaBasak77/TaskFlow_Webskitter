
export default class Task {
    constructor({
        id = crypto.randomUUID(),
        title,
        description = "",
        category = "Personal",
        priority = "Medium",
        dueDate = "",
        completed = false,
        completedAt = null,
        createdAt = new Date().toISOString(),
        updatedAt = new Date().toISOString()
    }) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.priority = priority;
        this.dueDate = dueDate;
        this.completed = completed;
        this.completedAt = completedAt;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    get isOverdue() {
        if (!this.dueDate || this.completed) return false;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const due = new Date(this.dueDate + "T00:00:00");

        return due < today;
    }

    toggleComplete() {
        this.completed = !this.completed;
        this.completedAt = this.completed
            ? new Date().toISOString()
            : null;

        this.updatedAt = new Date().toISOString();
    }
}
