/* =========================================================
   storage.js  — CAMADA DE DADOS
   Responsabilidade: ler e gravar dados no localStorage.
   Não conhece telas nem HTML. Só guarda e devolve dados.
   ========================================================= */

const Storage = {
    // Chaves usadas no localStorage (centralizadas para facilitar edição)
    KEYS: {
        USERS: "users",          // lista de contas cadastradas
        SESSION: "session",      // usuário logado no momento
        THEME: "theme",          // tema escolhido (light/dark)
        TASKS: "tasks_"          // prefixo: as tarefas ficam em "tasks_<usuario>"
    },

    // Lê um valor JSON. Se não existir, devolve o "fallback".
    get(key, fallback) {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    },

    // Grava um valor como JSON.
    set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },

    // Remove um valor.
    remove(key) {
        localStorage.removeItem(key);
    }
};
