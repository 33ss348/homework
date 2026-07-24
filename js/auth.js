/* =========================================================
   auth.js  — AUTENTICAÇÃO E SESSÃO
   Responsabilidade: cadastrar, logar, deslogar e proteger
   as telas que exigem login.
   Depende de: storage.js
   ========================================================= */

const Auth = {
    // Devolve a lista de usuários cadastrados.
    getUsers() {
        return Storage.get(Storage.KEYS.USERS, []);
    },

    // Cadastra um novo usuário. Devolve { ok, message }.
    register(username, password) {
        username = username.trim();

        if (!username || !password) {
            return { ok: false, message: "Preencha usuário e senha." };
        }

        const users = this.getUsers();
        const exists = users.some(u => u.username.toLowerCase() === username.toLowerCase());

        if (exists) {
            return { ok: false, message: "Esse usuário já existe." };
        }

        users.push({ username, password });
        Storage.set(Storage.KEYS.USERS, users);
        return { ok: true, message: "Conta criada com sucesso!" };
    },

    // Faz login. Devolve { ok, message }.
    login(username, password) {
        username = username.trim();

        const users = this.getUsers();
        const user = users.find(
            u => u.username.toLowerCase() === username.toLowerCase() && u.password === password
        );

        if (!user) {
            return { ok: false, message: "Usuário ou senha incorretos." };
        }

        Storage.set(Storage.KEYS.SESSION, user.username);
        return { ok: true, message: "Bem-vindo!" };
    },

    // Encerra a sessão.
    logout() {
        Storage.remove(Storage.KEYS.SESSION);
    },

    // Devolve o nome do usuário logado (ou null).
    currentUser() {
        return Storage.get(Storage.KEYS.SESSION, null);
    },

    // Protege uma tela: se não houver login, manda para o index (login).
    requireLogin() {
        if (!this.currentUser()) {
            window.location.href = "index.html";
        }
    },

    // Cria uma conta de teste na primeira execução (para testar o login).
    // Usuário: teste  |  Senha: 1234
    seedTestUser() {
        if (this.getUsers().length === 0) {
            this.register("teste", "1234");
        }
    },

    // Apaga a conta logada e suas tarefas.
    deleteAccount() {
        const username = this.currentUser();
        if (!username) return;

        let users = this.getUsers().filter(u => u.username !== username);
        Storage.set(Storage.KEYS.USERS, users);
        Storage.remove(Storage.KEYS.TASKS + username);
        this.logout();
    }
};
