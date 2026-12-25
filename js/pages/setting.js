
import TaskManager from "../models/TaskManager.js";

const manager = new TaskManager();

const DEFAULT_CATEGORIES = ["Personal", "Work", "Study", "Other"];

let categories = JSON.parse(
    localStorage.getItem("taskflow_categories")
) || DEFAULT_CATEGORIES;

const byId = id => document.getElementById(id);

// Display categories
function displayCategories() {
    const container = byId("categoryList");
    container.replaceChildren();

    categories.forEach(category => {
        const row = document.createElement("div");
        row.className = "d-flex justify-content-between align-items-center border rounded p-3 mb-2";

        const name = document.createElement("span");
        name.textContent = category;

        const deleteButton = document.createElement("button");
        deleteButton.className = "btn btn-sm btn-outline-danger";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            if (!confirm(`Delete the "${category}" category? Tasks using it will move to Other.`)) {
                return;
            }

            if (category === "Other") {
                alert("The Other category cannot be deleted.");
                return;
            }

            const tasks = manager.getAllTasks();

            tasks.forEach(task => {
                if (task.category === category) {
                    task.category = "Other";
                }
            });

            categories = categories.filter(item => item !== category);

            if (!categories.includes("Other")) {
                categories.push("Other");
            }

            localStorage.setItem("taskflow_categories", JSON.stringify(categories));
            manager.save();

            displayCategories();
            alert("Category deleted successfully.");
        });

        row.append(name, deleteButton);
        container.append(row);
    });
}

// Add category
byId("addCategoryBtn").addEventListener("click", () => {
    const input = byId("categoryInput");
    const category = input.value.trim();

    if (!category) {
        alert("Please enter a category name.");
        return;
    }

    if (category.length > 30) {
        alert("Category name must be 30 characters or less.");
        return;
    }

    if (categories.some(item => item.toLowerCase() === category.toLowerCase())) {
        alert("This category already exists.");
        return;
    }

    categories.push(category);

    localStorage.setItem("taskflow_categories", JSON.stringify(categories));

    input.value = "";
    displayCategories();
});

// Export tasks
byId("exportBtn").addEventListener("click", () => {
    const tasks = manager.getAllTasks();

    const file = new Blob(
        [JSON.stringify(tasks, null, 4)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = url;
    link.download = "taskflow-tasks.json";
    link.click();

    URL.revokeObjectURL(url);
});

// Clear all tasks
byId("clearTasksBtn").addEventListener("click", () => {
    if (!confirm("Are you sure you want to delete ALL tasks? This cannot be undone.")) {
        return;
    }

    localStorage.removeItem("taskflow_tasks");

    alert("All tasks have been cleared.");
    window.location.reload();
});

// Initial display
displayCategories();

console.log("Settings page initialized successfully");
