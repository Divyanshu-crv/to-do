const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const priority = document.getElementById("priority");
const category = document.getElementById("category");
const customCategory = document.getElementById("customCategory");

const addCategoryBtn = document.getElementById("addCategory");
const addTaskBtn = document.getElementById("addTask");

const taskList = document.getElementById("taskList");

const taskCounter = document.getElementById("taskCounter");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let customCategories =
JSON.parse(localStorage.getItem("customCategories")) || [];

loadCustomCategories();

renderTasks();

enableDragging();
/* =========================
   SAVE FUNCTIONS
========================= */

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function saveCategories() {
    localStorage.setItem(
        "customCategories",
        JSON.stringify(customCategories)
    );
}

/* =========================
   CATEGORY FUNCTIONS
========================= */

function loadCustomCategories() {

    customCategories.forEach(cat => {

        const option =
        document.createElement("option");

        option.value = cat;
        option.textContent = cat;

        category.appendChild(option);

    });

}

addCategoryBtn.addEventListener(
    "click",
    () => {

        const value =
        customCategory.value.trim();

        if (!value) return;

        if (
            customCategories.includes(value)
        ) {
            alert("Category already exists");
            return;
        }

        customCategories.push(value);

        saveCategories();

        const option =
        document.createElement("option");

        option.value = value;
        option.textContent = value;

        category.appendChild(option);

        customCategory.value = "";
    }
);

/* =========================
   ADD TASK
========================= */

addTaskBtn.addEventListener(
    "click",
    addTask
);

function addTask() {

    const text =
    taskInput.value.trim();

    if (!text) {
        alert("Enter a task");
        return;
    }

    const task = {

        id: Date.now(),

        text: text,

        date: taskDate.value,

        priority:
        priority.value,

        category:
        category.value,

        completed: false

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";
    taskDate.value = "";
}

/* =========================
   PROGRESS
========================= */

function updateProgress() {

    const total =
    tasks.length;

    const completed =
    tasks.filter(
        task => task.completed
    ).length;

    const percent =
    total === 0
    ? 0
    : Math.round(
        (completed / total) * 100
      );

    progressFill.style.width =
    percent + "%";

    progressText.textContent =
    percent + "%";

    taskCounter.textContent =
    `${completed}/${total} Tasks Completed`;
}

/* =========================
   RENDER TASKS
========================= */

function renderTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        taskList.innerHTML = `
            <div class="no-task">
                No Tasks Yet
            </div>
        `;

        updateProgress();

        return;
    }

    tasks.forEach(task => {

        const li =
        document.createElement("li");

        li.classList.add("task");

        if (task.completed) {
            li.classList.add(
                "completed"
            );
        }

        li.dataset.id = task.id;

        li.innerHTML = `

        <div class="task-left">

            <input
            type="checkbox"
            class="complete-checkbox"
            data-id="${task.id}"
            ${task.completed ? "checked" : ""}>

            <div class="task-content">

                <h3>
                    ${task.text}
                </h3>

                <p>
                    📅 ${formatDate(task.date)}
                </p>

                <p>
                    📂 ${task.category}
                </p>

                <span
                class="priority ${task.priority.toLowerCase()}">
                    ${task.priority}
                </span>

            </div>

        </div>

        <div class="task-actions">

            <button
            class="action-btn edit-btn"
            data-id="${task.id}">
                ✏️
            </button>

            <button
            class="action-btn delete-btn"
            data-id="${task.id}">
                🗑️
            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

    updateProgress();
}

/* =========================
   DATE FORMAT
========================= */

function formatDate(dateString) {

    if (!dateString)
        return "No Date";

    const date =
    new Date(dateString);

    return date.toLocaleString();
}

/* =========================
   COMPLETE / EDIT / DELETE
========================= */

taskList.addEventListener("click", (e) => {

    const id = Number(
        e.target.dataset.id
    );

    /* DELETE */

    if (
        e.target.classList.contains(
            "delete-btn"
        )
    ) {

        tasks = tasks.filter(
            task => task.id !== id
        );

        saveTasks();
        renderTasks();
    }

    /* EDIT */

    if (
        e.target.classList.contains(
            "edit-btn"
        )
    ) {

        const task =
        tasks.find(
            task => task.id === id
        );

        const updatedText =
        prompt(
            "Edit Task",
            task.text
        );

        if (
            updatedText &&
            updatedText.trim() !== ""
        ) {

            task.text =
            updatedText.trim();

            saveTasks();
            renderTasks();
        }
    }

});


/* =========================
   COMPLETE TASK
========================= */

taskList.addEventListener(
    "change",
    (e) => {

        if (
            e.target.classList.contains(
                "complete-checkbox"
            )
        ) {

            const id =
            Number(
                e.target.dataset.id
            );

            const task =
            tasks.find(
                task => task.id === id
            );

            task.completed =
            e.target.checked;

            saveTasks();
            renderTasks();
        }

    }
);


/* =========================
   SEARCH
========================= */

const searchInput =
document.getElementById(
    "searchInput"
);

searchInput.addEventListener(
    "input",
    () => {

        const value =
        searchInput.value
        .toLowerCase();

        const taskCards =
        document.querySelectorAll(
            ".task"
        );

        taskCards.forEach(card => {

            const title =
            card
            .querySelector("h3")
            .textContent
            .toLowerCase();

            if (
                title.includes(value)
            ) {
                card.style.display =
                "flex";
            } else {
                card.style.display =
                "none";
            }

        });

    }
);


/* =========================
   FILTER
========================= */

const filter =
document.getElementById(
    "filter"
);

filter.addEventListener(
    "change",
    () => {

        const value =
        filter.value;

        const taskCards =
        document.querySelectorAll(
            ".task"
        );

        taskCards.forEach(card => {

            const checkbox =
            card.querySelector(
                ".complete-checkbox"
            );

            const completed =
            checkbox.checked;

            if (
                value === "all"
            ) {

                card.style.display =
                "flex";

            }

            else if (
                value === "completed"
            ) {

                card.style.display =
                completed
                ? "flex"
                : "none";

            }

            else if (
                value === "pending"
            ) {

                card.style.display =
                !completed
                ? "flex"
                : "none";

            }

        });

    }
);


/* =========================
   DARK MODE
========================= */

const themeToggle =
document.getElementById(
    "themeToggle"
);

const savedTheme =
localStorage.getItem(
    "theme"
);

if (
    savedTheme === "dark"
) {

    document.body.classList.add(
        "dark"
    );

    themeToggle.textContent =
    "☀️";
}

themeToggle.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark"
        );

        const darkMode =
        document.body.classList.contains(
            "dark"
        );

        localStorage.setItem(
            "theme",
            darkMode
            ? "dark"
            : "light"
        );

        themeToggle.textContent =
        darkMode
        ? "☀️"
        : "🌙";

    }
);


/* =========================
   DRAG & DROP
========================= */

let draggedItem = null;

taskList.addEventListener(
    "dragstart",
    (e) => {

        if (
            e.target.classList.contains(
                "task"
            )
        ) {

            draggedItem =
            e.target;

            setTimeout(() => {

                e.target.classList.add(
                    "dragging"
                );

            }, 0);

        }

    }
);

taskList.addEventListener(
    "dragend",
    (e) => {

        e.target.classList.remove(
            "dragging"
        );

        updateTaskOrder();

    }
);

taskList.addEventListener(
    "dragover",
    (e) => {

        e.preventDefault();

        const afterElement =
        getDragAfterElement(
            taskList,
            e.clientY
        );

        const current =
        document.querySelector(
            ".dragging"
        );

        if (
            afterElement == null
        ) {

            taskList.appendChild(
                current
            );

        } else {

            taskList.insertBefore(
                current,
                afterElement
            );

        }

    }
);


/* =========================
   HELPER
========================= */

function getDragAfterElement(
    container,
    y
) {

    const draggableElements =
    [
        ...container.querySelectorAll(
            ".task:not(.dragging)"
        )
    ];

    return draggableElements.reduce(
        (
            closest,
            child
        ) => {

            const box =
            child.getBoundingClientRect();

            const offset =
            y -
            box.top -
            box.height / 2;

            if (
                offset < 0 &&
                offset > closest.offset
            ) {

                return {
                    offset,
                    element: child
                };

            }

            return closest;

        },

        {
            offset:
            Number.NEGATIVE_INFINITY
        }

    ).element;

}


/* =========================
   SAVE ORDER
========================= */

function updateTaskOrder() {

    const taskElements =
    document.querySelectorAll(
        ".task"
    );

    const newTasks = [];

    taskElements.forEach(el => {

        const id =
        Number(
            el.dataset.id
        );

        const task =
        tasks.find(
            task => task.id === id
        );

        if (task) {
            newTasks.push(task);
        }

    });

    tasks = newTasks;

    saveTasks();
}


/* =========================
   ENABLE DRAGGING
========================= */

function enableDragging() {

    const taskCards =
    document.querySelectorAll(
        ".task"
    );

    taskCards.forEach(card => {

        card.setAttribute(
            "draggable",
            true
        );

    });

}


/* =========================
   PATCH RENDER
========================= */

const originalRender =
renderTasks;

renderTasks = function () {

    originalRender();

    enableDragging();

};