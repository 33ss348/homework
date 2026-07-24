/* =========================================================
   dashboard.js  — LÓGICA DAS TAREFAS
   Responsabilidade: adicionar, marcar, apagar e exibir as
   tarefas do usuário logado.
   Depende de: storage.js, auth.js, theme.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    Theme.init();
    Auth.requireLogin(); // bloqueia acesso sem login

    const username = Auth.currentUser();
    const taskKey = Storage.KEYS.TASKS + username; // tarefas deste usuário

    // Elementos da tela
    const form = document.getElementById("task-form");
    const input = document.getElementById("task-input");
    const list = document.getElementById("task-list");
    const emptyState = document.getElementById("empty-state");
    const userLabel = document.getElementById("user-label");

    // Mostra o nome do usuário no topo.
    if (userLabel) userLabel.textContent = username;

    // Carrega as tarefas salvas deste usuário.
    let tasks = Storage.get(taskKey, []);

    function save() {
        Storage.set(taskKey, tasks);
    }

    // Desenha a lista de tarefas na tela.
    function render() {
        list.innerHTML = "";

        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            li.className = "task-item" + (task.done ? " done" : "");

            li.innerHTML = `
                <input type="checkbox" class="task-check" ${task.done ? "checked" : ""}>
                <span class="task-text"></span>
                <button class="delete-btn" aria-label="Apagar tarefa">
                    <i class="bi bi-trash"></i>
                </button>
            `;

            li.querySelector(".task-text").textContent = task.text;

            // Marcar / desmarcar como concluída
            li.querySelector(".task-check").addEventListener("change", () => {
                tasks[index].done = !tasks[index].done;
                save();
                render();
            });

            // Apagar tarefa
            li.querySelector(".delete-btn").addEventListener("click", () => {
                tasks.splice(index, 1);
                save();
                render();
            });

            list.appendChild(li);
        });

        // Mostra/esconde o estado vazio.
        emptyState.classList.toggle("hidden", tasks.length > 0);
    }

    // Adicionar nova tarefa.
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;

        tasks.push({ text, done: false });
        input.value = "";
        save();
        render();
    });

    render();
});
