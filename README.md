# JavaScript To-Do List

A simple to-do list that runs in the browser, built with plain HTML, CSS, and JavaScript (no frameworks or build step).

## Features

- Add tasks with a due date (year, month, day); invalid dates such as `2026-02-30` are rejected
- Remove tasks
- Sort tasks by order added, oldest due date, or newest due date
- Tasks are saved in the browser's `localStorage`, so they survive a page refresh
- Keyboard flow: press **Enter** to move from the task field to year → month → day, and **Enter** on the day field adds the task

## Getting started

1. Clone or download this folder.
2. Open `index.html` in any modern web browser.

That's it. There are no dependencies to install.

## Usage

1. Type a task in the **Enter a task** field.
2. Fill in the due date as `YYYY`, `MM`, and `DD`.
3. Click **Add**, or press **Enter** in the day field.
4. Use the **Sort by** dropdown to reorder the list.
5. Click **Remove** next to a task to delete it.

All four fields must be filled in before a task is added.

## Project structure

```
todo-list/
├── index.html   # Page layout: inputs, sort dropdown, task list
├── style.css    # Basic styling
├── script.js    # Task logic: add, remove, sort, display, save
└── README.md
```
