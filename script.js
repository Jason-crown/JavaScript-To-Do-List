const taskInput = document.getElementById("taskInput");
const yearInput = document.getElementById("yearInput");
const monthInput = document.getElementById("monthInput");
const dayInput = document.getElementById("dayInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const sortSelect = document.getElementById("sortSelect");

const STORAGE_KEY = "todoTasks";

const tasks = loadTasks();

function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function saveTasks() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        // Storage unavailable (e.g. private mode); tasks stay in memory only.
    }
}

// Returns a "YYYY-MM-DD" string, or null if the date is not a real calendar date.
function buildDate(yearText, monthText, dayText) {
    if (!/^\d{4}$/.test(yearText) || !/^\d{1,2}$/.test(monthText) || !/^\d{1,2}$/.test(dayText)) {
        return null;
    }

    const year = Number(yearText);
    const month = Number(monthText);
    const day = Number(dayText);

    const check = new Date(year, month - 1, day);
    if (check.getFullYear() !== year || check.getMonth() !== month - 1 || check.getDate() !== day) {
        return null;
    }

    return yearText + "-" + String(month).padStart(2, "0") + "-" + String(day).padStart(2, "0");
}

function addTask() {
    const task = taskInput.value.trim();
    const year = yearInput.value.trim();
    const month = monthInput.value.trim();
    const day = dayInput.value.trim();

    if (task === "" || year === "" || month === "" || day === "") {
        return;
    }

    const date = buildDate(year, month, day);

    if (date === null) {
        alert("Please enter a valid date.");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: task,
        date: date
    };

    tasks.push(newTask);
    saveTasks();

    displayTasks();

    taskInput.value = "";
    yearInput.value = "";
    monthInput.value = "";
    dayInput.value = "";
    taskInput.focus();
}

// Sorts a copy so the tasks array always keeps the order tasks were added.
function getSortedTasks() {
    const sorted = tasks.slice();
    const sortType = sortSelect.value;

    if (sortType === "oldest") {
        sorted.sort(function(a, b) {
            return a.date.localeCompare(b.date);
        });
    }

    if (sortType === "newest") {
        sorted.sort(function(a, b) {
            return b.date.localeCompare(a.date);
        });
    }

    return sorted;
}

function displayTasks() {
    taskList.innerHTML = "";

    for (const task of getSortedTasks()) {
        const listItem = document.createElement("li");

        listItem.textContent = task.text + " - Due: " + task.date;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {
            const index = tasks.findIndex(function(item) {
                return item.id === task.id;
            });

            if (index !== -1) {
                tasks.splice(index, 1);
                saveTasks();
            }

            displayTasks();
        });

        listItem.appendChild(removeButton);
        taskList.appendChild(listItem);
    }
}

addButton.addEventListener("click", addTask);

sortSelect.addEventListener("change", displayTasks);

taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        yearInput.focus();
    }
});

yearInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        monthInput.focus();
    }
});

monthInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        dayInput.focus();
    }
});

dayInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addTask();
    }
});

displayTasks();
