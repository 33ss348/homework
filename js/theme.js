/* =========================================================
   theme.js  — TEMA (claro / escuro)
   Responsabilidade: aplicar e alternar o tema.
   Usado em TODAS as telas. Depende de: storage.js
   ========================================================= */

const Theme = {
    // Aplica um tema e guarda a escolha.
    apply(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        Storage.set(Storage.KEYS.THEME, theme);

        // Atualiza o ícone do botão de tema, se ele existir na tela.
        const btn = document.getElementById("theme-btn");
        if (btn) {
            btn.innerHTML = theme === "dark"
                ? '<i class="bi bi-sun-fill"></i>'
                : '<i class="bi bi-moon-fill"></i>';
        }
    },

    // Alterna entre claro e escuro.
    toggle() {
        const current = document.documentElement.getAttribute("data-theme");
        this.apply(current === "dark" ? "light" : "dark");
    },

    // Carrega o tema salvo (ou "light" por padrão) e liga o botão.
    init() {
        this.apply(Storage.get(Storage.KEYS.THEME, "light"));

        const btn = document.getElementById("theme-btn");
        if (btn) {
            btn.addEventListener("click", () => this.toggle());
        }
    }
};
