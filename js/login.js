/* =========================================================
   login.js  — LÓGICA DA TELA DE LOGIN
   Responsabilidade: ligar o formulário de login/cadastro
   às funções do Auth e dar feedback ao usuário.
   Depende de: storage.js, auth.js, theme.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    Theme.init();
    Auth.seedTestUser(); // garante uma conta de teste (teste / 1234)

    // Se já estiver logado, vai direto para o dashboard.
    if (Auth.currentUser()) {
        window.location.href = "dashboard.html";
        return;
    }

    const form = document.getElementById("login-form");
    const userInput = document.getElementById("username");
    const passInput = document.getElementById("password");
    const message = document.getElementById("message");
    const toggleLink = document.getElementById("toggle-mode");
    const submitBtn = document.getElementById("submit-btn");
    const formTitle = document.getElementById("form-title");

    // Controla se estamos em modo "login" ou "cadastro".
    let mode = "login";

    // Mostra uma mensagem de erro ou sucesso.
    function showMessage(text, type) {
        message.textContent = text;
        message.className = "message " + type; // type: "error" ou "success"
    }

    // Alterna entre as telas de login e cadastro.
    toggleLink.addEventListener("click", (e) => {
        e.preventDefault();
        mode = mode === "login" ? "register" : "login";

        if (mode === "login") {
            formTitle.textContent = "Entrar";
            submitBtn.textContent = "Entrar";
            toggleLink.textContent = "Não tem conta? Cadastre-se";
        } else {
            formTitle.textContent = "Criar conta";
            submitBtn.textContent = "Cadastrar";
            toggleLink.textContent = "Já tem conta? Entrar";
        }
        showMessage("", "");
    });

    // Envio do formulário.
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = userInput.value;
        const password = passInput.value;

        if (mode === "register") {
            const result = Auth.register(username, password);
            if (result.ok) {
                showMessage(result.message + " Faça login.", "success");
                toggleLink.click(); // volta ao modo login
            } else {
                showMessage(result.message, "error");
            }
        } else {
            const result = Auth.login(username, password);
            if (result.ok) {
                window.location.href = "dashboard.html";
            } else {
                showMessage(result.message, "error");
            }
        }
    });
});
