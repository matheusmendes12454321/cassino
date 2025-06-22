document.addEventListener("DOMContentLoaded", () => {
    const loginBtn = document.querySelector(".login-btn");
    const cadastroBtn = document.querySelector(".cadastrar-btn");
    const loginModal = document.getElementById("loginModal");
    const cadastroModal = document.getElementById("cadastroModal");
    const fecharBtns = document.querySelectorAll(".fechar");

    loginBtn.addEventListener("click", () => {
        loginModal.classList.remove("oculto");
        cadastroModal.classList.add("oculto");
    });

    cadastroBtn.addEventListener("click", () => {
        cadastroModal.classList.remove("oculto");
        loginModal.classList.add("oculto");
    });

    fecharBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            loginModal.classList.add("oculto");
            cadastroModal.classList.add("oculto");
        });
    });

    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
    if (usuarioLogado) {
        mostrarPerfil();
    }

    // Removido: abrirJogoMines();
});

// Cadastro
function cadastrarUsuario() {
    const nome = document.getElementById("nomeCadastro").value.trim();
    const email = document.getElementById("emailCadastro").value.trim();
    const senha = document.getElementById("senhaCadastro").value;

    if (!nome || !email || !senha) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    if (usuarios.some((usuario) => usuario.email === email)) {
        alert("Já existe um usuário cadastrado com este e-mail.");
        return;
    }

    const novoUsuario = { nome, email, senha };
    usuarios.push(novoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    alert("Usuário cadastrado com sucesso!");
    limparCampos();
    document.getElementById("cadastroModal").classList.add("oculto");
}

// Login
function entrarUsuario() {
    const email = document.getElementById("emailLogin").value.trim();
    const senha = document.getElementById("senhaLogin").value;

    if (!email || !senha) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuario = usuarios.find(
        (usuario) => usuario.email === email && usuario.senha === senha
    );

    if (!usuario) {
        alert("E-mail ou senha incorretos.");
        return;
    }

    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
    alert(`Bem-vindo, ${usuario.nome}!`);
    limparCampos();
    document.getElementById("loginModal").classList.add("oculto");
    mostrarPerfil();
}

// Mostrar perfil
function mostrarPerfil() {
    const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
    if (!usuario) return;

    document.getElementById("nomePerfil").value = usuario.nome;
    document.getElementById("emailPerfil").value = usuario.email;

    document.getElementById("fotoPreview").src =
        usuario.fotoPerfil || "https://via.placeholder.com/100";

    document.getElementById("nomeUsuario").textContent = `👤 ${usuario.nome}`;
    document.getElementById("areaUsuario").classList.remove("oculto");
    document.querySelector(".login-btn").classList.add("oculto");
    document.querySelector(".cadastrar-btn").classList.add("oculto");
    document.getElementById("perfil").classList.add("oculto");
}

function abrirPerfil() {
    const perfil = document.getElementById("perfil");
    perfil.classList.toggle("oculto");
}

function deslogar() {
    localStorage.removeItem("usuarioLogado");
    document.querySelector(".login-btn").classList.remove("oculto");
    document.querySelector(".cadastrar-btn").classList.remove("oculto");
    document.getElementById("areaUsuario").classList.add("oculto");
    document.getElementById("perfil").classList.add("oculto");
    location.reload();
}

function salvarPerfil() {
    const nome = document.getElementById("nomePerfil").value.trim();
    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (!nome) {
        alert("Nome não pode ser vazio.");
        return;
    }

    usuarioLogado.nome = nome;

    const fileInput = document.getElementById("fotoPerfil");
    const file = fileInput.files[0];

    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            usuarioLogado.fotoPerfil = e.target.result;
            atualizarUsuario(usuarioLogado, usuarios);
            document.getElementById("fotoPreview").src =
                usuarioLogado.fotoPerfil;
        };
        reader.readAsDataURL(file);
    } else {
        atualizarUsuario(usuarioLogado, usuarios);
    }
}

function atualizarUsuario(usuarioAtualizado, usuarios) {
    const index = usuarios.findIndex(
        (u) => u.email === usuarioAtualizado.email
    );
    if (index !== -1) {
        usuarios[index] = usuarioAtualizado;
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        localStorage.setItem(
            "usuarioLogado",
            JSON.stringify(usuarioAtualizado)
        );
        alert("Perfil atualizado com sucesso!");
        mostrarPerfil();
    }
}

function limparCampos() {
    const ids = [
        "nomeCadastro",
        "emailCadastro",
        "senhaCadastro",
        "emailLogin",
        "senhaLogin",
    ];
    ids.forEach((id) => {
        const campo = document.getElementById(id);
        if (campo) campo.value = "";
    });
}

// Abre o jogo Mines
function abrirJogo(nomeJogo) {
    if (nomeJogo === "mines") {
        document.getElementById("jogoMines").classList.remove("oculto");
        gerarCampoMinado();
    } else {
        alert(`O jogo "${nomeJogo}" ainda está em desenvolvimento.`);
    }
}

function abrirJogoMines() {
    const jogoDiv = document.getElementById("jogoMines");
    jogoDiv.classList.remove("oculto");
    gerarCampoMinado();
}

function fecharJogo() {
    document.getElementById("jogoMines").classList.add("oculto");
}

function gerarCampoMinado() {
    const campo = document.getElementById("campoMinado");
    campo.innerHTML = "";
    campo.style.display = "grid";
    campo.style.gridTemplateColumns = "repeat(5, 50px)";
    campo.style.gap = "5px";

    for (let i = 0; i < 25; i++) {
        const celula = document.createElement("div");
        celula.classList.add("celula");
        celula.addEventListener("click", () => revelarCelula(celula));
        campo.appendChild(celula);
    }
}

function revelarCelula(celula) {
    if (celula.classList.contains("revelada")) return;

    celula.classList.add("revelada");
    const isBomba = Math.random() < 0.2;
    celula.textContent = isBomba ? "💣" : "💎";
    celula.style.backgroundColor = isBomba ? "#e74c3c" : "#27ae60";

    if (isBomba) {
        alert("Você perdeu! Clique em fechar para tentar novamente.");
        revelarTodasBombas();
    }
}

function revelarTodasBombas() {
    const celulas = document.querySelectorAll("#campoMinado .celula");
    celulas.forEach((celula) => {
        if (!celula.classList.contains("revelada")) {
            const isBomba = Math.random() < 0.2;
            if (isBomba) {
                celula.textContent = "💣";
                celula.style.backgroundColor = "#e74c3c";
                celula.classList.add("revelada");
            }
        }
    });
}
