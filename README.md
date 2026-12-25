# TaskFlow – Personal Task Management Application

## 1. Project Overview

TaskFlow is a web-based personal task management application designed to help users organize, manage, and track their daily activities efficiently.

Users can create tasks, update task details, assign categories and priorities, set due dates, track completion status, and view upcoming tasks.

The application uses browser LocalStorage to save task data, so tasks remain available after refreshing the page.

## 2. Features

### Dashboard
- Displays total tasks.
- Shows active and completed tasks.
- Displays overdue task count.
- Shows recently created tasks.

### Task Management
- Add new tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed or active.
- Assign categories and priorities.
- Set task due dates.
- Search and filter tasks.

### Upcoming Tasks
- View overdue tasks.
- View tasks due today.
- View tasks due tomorrow.
- View future tasks.

### Settings
- Add new task categories.
- Delete existing categories.
- Export task data as a JSON file.
- Clear all saved tasks.

### Notifications
- Displays toast notifications for user actions.
- Provides success, error, and warning messages.

## 3. Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- Bootstrap 5.3.3
- Browser LocalStorage

## 4. Project Folder Structure

```text
TaskFlow/
│
├── index.html
├── tasks.html
├── upcoming.html
├── settings.html
├── README.md
│
├── css/
│   └── style.css
│
└── js/
    │
    ├── models/
    │   ├── Task.js
    │   └── TaskManager.js
    │
    ├── services/
    │   └── StorageService.js
    │
    ├── pages/
    │   ├── dashboard.js
    │   ├── tasks.js
    │   ├── upcoming.js
    │   └── settings.js
    │
    └── utils/
        └── toast.js
```

## 5. Installation and Setup

Follow these steps to run the application:

1. Download or clone the project.
2. Open the TaskFlow folder in Visual Studio Code.
3. Install the Live Server extension in VS Code.
4. Open the project folder.
5. Right-click on `index.html`.
6. Select **Open with Live Server**.
7. The application will open in your default browser.

## 6. Data Storage

TaskFlow uses browser LocalStorage to store task information.

**Storage keys:**

- `taskflow_tasks` – Stores task information.
- `taskflow_categories` – Stores task categories.

The saved data remains available in the same browser and website origin unless it is cleared.

## 7. Application Pages

| Page | Description |
|---|---|
| Dashboard | Displays task statistics and recent tasks. |
| Tasks | Allows users to create, edit, delete, search, and filter tasks. |
| Upcoming | Displays overdue and upcoming tasks based on due dates. |
| Settings | Allows users to manage categories and task data. |

## 8. Future Improvements

- User authentication and registration.
- Cloud-based database integration.
- Task reminders and notifications.
- Drag-and-drop task organization.
- Dark mode.
- Multi-device synchronization.

## 9. Conclusion

TaskFlow provides a simple and user-friendly solution for managing everyday tasks.

This project demonstrates the practical implementation of HTML, CSS, JavaScript, object-oriented programming, DOM manipulation, modular code organization, Bootstrap, and browser LocalStorage.

---

**Developed as a Personal Task Management Project.**