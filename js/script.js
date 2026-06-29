const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const themeBtn = document.getElementById("theme-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ----- Tarefas -----
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task-item" + (task.done ? " done" : "");

        li.innerHTML = `
            <input type="checkbox" class="task-check" ${task.done ? "checked" : ""}>
            <span class="task-text"></span>
            <button class="delete-btn" aria-label="Delete task">
                <i class="bi bi-trash"></i>
            </button>
        `;

        li.querySelector(".task-text").textContent = task.text;

        li.querySelector(".task-check").addEventListener("change", () => {
            tasks[index].done = !tasks[index].done;
            save();
            render();
        });

        li.querySelector(".delete-btn").addEventListener("click", () => {
            tasks.splice(index, 1);
            save();
            render();
        });

        list.appendChild(li);
    });

    emptyState.classList.toggle("hidden", tasks.length > 0);
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    tasks.push({ text, done: false });
    input.value = "";
    save();
    render();
});

// ----- Tema -----
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeBtn.innerHTML = theme === "dark"
        ? '<i class="bi bi-sun-fill"></i>'
        : '<i class="bi bi-moon-fill"></i>';
    localStorage.setItem("theme", theme);
}

themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});

applyTheme(localStorage.getItem("theme") || "light");
render();
