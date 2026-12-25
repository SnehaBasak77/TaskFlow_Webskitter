
import TaskManager from "../models/TaskManager.js";

console.log("UPCOMING.JS IS RUNNING");

const manager = new TaskManager();

const byId = id => document.getElementById(id);

// Get today's date without time
function getToday() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today;
}

// Convert date string into Date object
function parseDate(date) {
    if (!date) return null;
    return new Date(date + "T00:00:00");
}

// Format date
function formatDate(date) {
    return parseDate(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

// Create task card
function createTaskCard(task) {
    const card = document.createElement("div");
    card.className = "task-item mb-3";

    const title = document.createElement("h6");
    title.textContent = task.title;

    const details = document.createElement("p");
    details.className = "small text-secondary mb-2";
    details.textContent =
        `${task.category} · ${task.priority} Priority · Due ${formatDate(task.dueDate)}`;

    const status = document.createElement("span");
    status.className = task.completed
        ? "badge text-bg-success"
        : "badge text-bg-secondary";

    status.textContent = task.completed
        ? "Completed"
        : "Active";

    card.append(title, details, status);

    return card;
}

// Display tasks in a section
function displayTasks(containerId, tasks, emptyMessage) {
    const container = byId(containerId);

    container.replaceChildren();

    if (tasks.length === 0) {
        const message = document.createElement("p");
        message.className = "text-secondary mb-0";
        message.textContent = emptyMessage;

        container.append(message);
        return;
    }

    tasks.forEach(task => {
        container.append(createTaskCard(task));
    });
}

// Load upcoming tasks
function loadUpcomingTasks() {
    const tasks = manager.getAllTasks();

    const today = getToday();

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const todayString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    const tomorrowString = [
        tomorrow.getFullYear(),
        String(tomorrow.getMonth() + 1).padStart(2, "0"),
        String(tomorrow.getDate()).padStart(2, "0")
    ].join("-");

    const activeTasks = tasks.filter(
        task => !task.completed && task.dueDate
    );

    const overdue = activeTasks.filter(
        task => task.dueDate < todayString
    );

    const dueToday = activeTasks.filter(
        task => task.dueDate === todayString
    );

    const dueTomorrow = activeTasks.filter(
        task => task.dueDate === tomorrowString
    );

    const coming = activeTasks.filter(
        task => task.dueDate > tomorrowString
    );

    // Update summary numbers
    byId("todayCount").textContent = dueToday.length;
    byId("tomorrowCount").textContent = dueTomorrow.length;
    byId("comingCount").textContent = coming.length;

    // Display tasks
    displayTasks(
        "overdueTasks",
        overdue,
        "No overdue tasks. Great work!"
    );

    displayTasks(
        "todayTasks",
        dueToday,
        "No tasks due today."
    );

    displayTasks(
        "tomorrowTasks",
        dueTomorrow,
        "No tasks due tomorrow."
    );

    displayTasks(
        "comingTasks",
        coming,
        "No upcoming tasks."
    );
}

// Initialize page
loadUpcomingTasks();

console.log("Upcoming page initialized successfully");
