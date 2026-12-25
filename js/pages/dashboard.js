
import TaskManager from "../models/TaskManager.js";

console.log("DASHBOARD.JS IS RUNNING");

const manager = new TaskManager();

const byId = (id) => document.getElementById(id);

// Calculate task statistics
function updateStatistics() {
    const tasks = manager.getAllTasks();

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        task => task.completed
    ).length;

    const activeTasks = tasks.filter(
        task => !task.completed
    ).length;

    const overdueTasks = tasks.filter(
        task => task.isOverdue
    ).length;

    // Update dashboard numbers
    if (byId("totalTasks")) {
        byId("totalTasks").textContent = totalTasks;
    }

    if (byId("activeTasks")) {
        byId("activeTasks").textContent = activeTasks;
    }

    if (byId("completedTasks")) {
        byId("completedTasks").textContent = completedTasks;
    }

    if (byId("overdueTasks")) {
        byId("overdueTasks").textContent = overdueTasks;
    }
}

// Format date
function formatDate(date) {
    if (!date) return "No due date";

    return new Date(date + "T00:00:00").toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );
}

// Display recent tasks
function displayRecentTasks() {
    const container = byId("recentTasks");

    if (!container) return;

    const tasks = manager.getAllTasks();

    // Show latest 5 tasks
    const recentTasks = [...tasks]
        .sort((a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        )
        .slice(0, 5);

    container.replaceChildren();

    if (recentTasks.length === 0) {
        const message = document.createElement("p");

        message.className = "text-secondary";
        message.textContent = "No tasks available. Add your first task!";

        container.append(message);
        return;
    }

    recentTasks.forEach(task => {
        const card = document.createElement("div");

        card.className = "task-item mb-3";

        const title = document.createElement("h6");

        title.textContent = task.title;

        const details = document.createElement("p");

        details.className = "small text-secondary mb-2";

        details.textContent =
            `${task.category} · ${task.priority} Priority · ${formatDate(task.dueDate)}`;

        const status = document.createElement("span");

        status.className = task.completed
            ? "badge text-bg-success"
            : "badge text-bg-secondary";

        status.textContent = task.completed
            ? "Completed"
            : "Active";

        card.append(title, details, status);

        container.append(card);
    });
}

// Initialize dashboard
function initializeDashboard() {
    updateStatistics();
    displayRecentTasks();
}

initializeDashboard();

console.log("Dashboard initialized successfully");
