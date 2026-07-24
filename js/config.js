/* =========================================================
   config.js  — LÓGICA DAS CONFIGURAÇÕES
   Responsabilidade: trocar tema, limpar tarefas, sair e
   apagar a conta.
   Depende de: storage.js, auth.js, theme.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    Theme.init();
    Auth.requireLogin(); // bloqueia acesso sem login

    const username = Auth.currentUser();
    const taskKey = Storage.KEYS.TASKS + username;

    // Elementos da tela
    const userLabel = document.getElementById("user-label");
    const themeSelect = document.getElementById("theme-select");
    const clearBtn = document.getElementById("clear-tasks");
    const logoutBtn = document.getElementById("logout-btn");
    const deleteBtn = document.getElementById("delete-account");

    if (userLabel) userLabel.textContent = username;

    // Deixa o seletor de tema sincronizado com o tema atual.
    themeSelect.value = Storage.get(Storage.KEYS.THEME, "light");
    themeSelect.addEventListener("change", () => {
        Theme.apply(themeSelect.value);
    });

    // Limpar todas as tarefas do usuário.
    clearBtn.addEventListener("click", () => {
        if (confirm("Apagar TODAS as suas tarefas?")) {
            Storage.set(taskKey, []);
            alert("Tarefas apagadas.");
        }
    });

    // Sair (logout).
    logoutBtn.addEventListener("click", () => {
        Auth.logout();
        window.location.href = "index.html";
    });

    // Apagar conta.
    deleteBtn.addEventListener("click", () => {
        if (confirm("Apagar sua conta e todas as tarefas? Isso não pode ser desfeito.")) {
            Auth.deleteAccount();
            window.location.href = "index.html";
        }
    });
});
