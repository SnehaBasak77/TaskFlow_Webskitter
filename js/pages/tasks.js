
import TaskManager from "../models/TaskManager.js";

console.log("TASKS.JS IS RUNNING");

// Initialize Task Manager
const manager = new TaskManager();

// Get HTML elements
const byId = (id) => document.getElementById(id);

const taskModal = new bootstrap.Modal(byId("taskModal"));
const deleteModal = new bootstrap.Modal(byId("deleteModal"));

const form = byId("taskForm");

let editingId = null;
let deletingId = null;

const priorityRank = {
    High: 3,
    Medium: 2,
    Low: 1
};

// Create HTML elements safely
function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

// Format date
function formatDate(value) {
    if (!value) return "No due date";

    return new Date(value + "T00:00:00").toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );
}

// Display due date status
function getDueText(task) {
    if (!task.dueDate) return "No due date";

    if (task.isOverdue) {
        return "Overdue · " + formatDate(task.dueDate);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(task.dueDate + "T00:00:00");

    const days = Math.round(
        (dueDate - today) / 86400000
    );

    if (days === 0) return "Due today";
    if (days === 1) return "Due tomorrow";

    return "Due " + formatDate(task.dueDate);
}

// Search, filter and sort tasks
function getFilteredTasks() {
    let tasks = manager.getAllTasks();

    const search = byId("searchInput").value
        .trim()
        .toLowerCase();

    if (search) {
        tasks = tasks.filter(task =>
            task.title.toLowerCase().includes(search) ||
            task.description.toLowerCase().includes(search)
        );
    }

    const status = byId("statusFilter").value;

    if (status === "active") {
        tasks = tasks.filter(task => !task.completed);
    }

    if (status === "completed") {
        tasks = tasks.filter(task => task.completed);
    }

    if (status === "overdue") {
        tasks = tasks.filter(task => task.isOverdue);
    }

    const category = byId("categoryFilter").value;

    if (category !== "all") {
        tasks = tasks.filter(task => task.category === category);
    }

    const priority = byId("priorityFilter").value;

    if (priority !== "all") {
        tasks = tasks.filter(task => task.priority === priority);
    }

    const sort = byId("sortFilter").value;

    if (sort === "dueDate") {
        tasks.sort((a, b) => {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;

            return a.dueDate.localeCompare(b.dueDate);
        });
    }

    if (sort === "priority") {
        tasks.sort(
            (a, b) => priorityRank[b.priority] - priorityRank[a.priority]
        );
    }

    if (sort === "createdAt") {
        tasks.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
    }

    if (sort === "title") {
        tasks.sort(
            (a, b) => a.title.localeCompare(b.title)
        );
    }

    return tasks;
}

// Create individual task card
function createTaskCard(task) {
    const card = createElement(
        "article",
        "task-item" + (task.completed ? " task-completed" : "")
    );

    const layout = createElement(
        "div",
        "d-flex justify-content-between align-items-start flex-wrap gap-3"
    );

    const info = createElement("div", "flex-grow-1");

    info.append(
        createElement("h5", "task-title mb-2", task.title)
    );

    if (task.description) {
        info.append(
            createElement("p", "mb-2", task.description)
        );
    }

    const meta = createElement(
        "div",
        "d-flex flex-wrap gap-2 align-items-center"
    );

    meta.append(
        createElement("span", "badge text-bg-light", task.category)
    );

    const priorityClass =
        task.priority === "High"
            ? "text-bg-danger"
            : task.priority === "Medium"
                ? "text-bg-warning"
                : "text-bg-success";

    meta.append(
        createElement(
            "span",
            "badge " + priorityClass,
            task.priority + " priority"
        )
    );

    meta.append(
        createElement(
            "span",
            "small " + (task.isOverdue ? "text-danger fw-bold" : "text-secondary"),
            getDueText(task)
        )
    );

    meta.append(
        createElement(
            "span",
            "badge " + (task.completed ? "text-bg-success" : "text-bg-secondary"),
            task.completed ? "Completed" : "Active"
        )
    );

    info.append(meta);

    // Action buttons
    const actions = createElement(
        "div",
        "d-flex gap-2 flex-wrap"
    );

    const completeButton = createElement(
        "button",
        "btn btn-sm btn-outline-success",
        task.completed ? "Mark Active" : "Complete"
    );

    completeButton.type = "button";

    completeButton.addEventListener("click", () => {
        manager.toggleTask(task.id);
        renderTasks();
    });

    const editButton = createElement(
        "button",
        "btn btn-sm btn-outline-primary",
        "Edit"
    );

    editButton.type = "button";

    editButton.addEventListener("click", () => {
        openEditModal(task);
    });

    const deleteButton = createElement(
        "button",
        "btn btn-sm btn-outline-danger",
        "Delete"
    );

    deleteButton.type = "button";

    deleteButton.addEventListener("click", () => {
        deletingId = task.id;
        deleteModal.show();
    });

    actions.append(
        completeButton,
        editButton,
        deleteButton
    );

    layout.append(info, actions);
    card.append(layout);

    return card;
}

// Display all filtered tasks
function renderTasks() {
    const taskList = byId("taskList");
    const tasks = getFilteredTasks();

    taskList.replaceChildren();

    byId("taskCount").textContent =
        `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;

    if (tasks.length === 0) {
        const empty = createElement("div", "empty-state");

        empty.append(
            createElement("h5", "", "No tasks found"),
            createElement(
                "p",
                "mb-0",
                manager.getAllTasks().length
                    ? "Try changing your search or filters."
                    : "Add your first task using the button above."
            )
        );

        taskList.append(empty);
        return;
    }

    tasks.forEach(task => {
        taskList.append(createTaskCard(task));
    });
}

// Reset form
function resetForm() {
    form.reset();

    editingId = null;

    form.classList.remove("was-validated");

    byId("taskTitle").setCustomValidity("");
    byId("taskDescription").setCustomValidity("");

    byId("descriptionCount").textContent = "0 / 500";
}

// Open edit modal
function openEditModal(task) {
    editingId = task.id;

    byId("taskTitle").value = task.title;
    byId("taskDescription").value = task.description;
    byId("taskCategory").value = task.category;
    byId("taskPriority").value = task.priority;
    byId("taskDueDate").value = task.dueDate;

    byId("descriptionCount").textContent =
        task.description.length + " / 500";

    byId("taskModalLabel").textContent = "Edit Task";

    taskModal.show();
}

// Add new task button
byId("addTaskBtn").addEventListener("click", () => {
    resetForm();

    byId("taskModalLabel").textContent = "Add New Task";
});

// Description character counter
byId("taskDescription").addEventListener("input", () => {
    const length = byId("taskDescription").value.length;

    byId("descriptionCount").textContent =
        length + " / 500";
});

// Save task
form.addEventListener("submit", (event) => {
    event.preventDefault();

    form.classList.add("was-validated");

    const title = byId("taskTitle").value.trim();
    const description = byId("taskDescription").value.trim();

    byId("taskTitle").setCustomValidity(
        title.length < 3 || title.length > 100
            ? "Title must contain 3 to 100 characters."
            : ""
    );

    byId("taskDescription").setCustomValidity(
        description.length > 500
            ? "Description cannot exceed 500 characters."
            : ""
    );

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const taskData = {
        title,
        description,
        category: byId("taskCategory").value,
        priority: byId("taskPriority").value,
        dueDate: byId("taskDueDate").value
    };

    try {
        if (editingId) {
            manager.updateTask(editingId, taskData);
        } else {
            manager.addTask(taskData);
        }

        console.log("Task saved:", manager.getAllTasks());

        taskModal.hide();

        resetForm();

        renderTasks();

    } catch (error) {
        console.error("Task saving failed:", error);
        alert(error.message);
    }
});

// Confirm task deletion
byId("confirmDeleteBtn").addEventListener("click", () => {
    if (!deletingId) return;

    try {
        manager.deleteTask(deletingId);

        deletingId = null;

        deleteModal.hide();

        renderTasks();

    } catch (error) {
        console.error("Task deletion failed:", error);
        alert(error.message);
    }
});

// Search and filter events
[
    "searchInput",
    "statusFilter",
    "categoryFilter",
    "priorityFilter",
    "sortFilter"
].forEach(id => {
    byId(id).addEventListener("input", renderTasks);
    byId(id).addEventListener("change", renderTasks);
});

// Clear filters
byId("clearFiltersBtn").addEventListener("click", () => {
    byId("searchInput").value = "";
    byId("statusFilter").value = "all";
    byId("categoryFilter").value = "all";
    byId("priorityFilter").value = "all";
    byId("sortFilter").value = "dueDate";

    renderTasks();
});

// Reset form when modal closes
byId("taskModal").addEventListener("hidden.bs.modal", () => {
    resetForm();

    byId("taskModalLabel").textContent = "Add New Task";
});

// Initial display
renderTasks();

console.log("TaskFlow Tasks Page Initialized");
