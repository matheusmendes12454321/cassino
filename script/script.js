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
});

// Cadastro
function cadastrarUsuario() {
    const nome = document.getElementById("nomeCadastro").value.trim();
    const email = document.getElementById("emailCadastro").value.trim();
    const senha = document.getElementById("senhaCadastro").value;

    if (!nome || !email || !senha) {
        alert("Preencha todos os campos.");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    if (usuarios.some((u) => u.email === email)) {
        alert("Usuário já existe.");
        return;
    }

    const novoUsuario = { nome, email, senha, saldo: 100, fotoPerfil: "" };
    usuarios.push(novoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    alert("Cadastro realizado com sucesso!");
    limparCampos();
    document.getElementById("cadastroModal").classList.add("oculto");
}

// Login
function entrarUsuario() {
    const email = document.getElementById("emailLogin").value.trim();
    const senha = document.getElementById("senhaLogin").value;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuario = usuarios.find((u) => u.email === email && u.senha === senha);

    if (!usuario) {
        alert("Usuário ou senha incorretos.");
        return;
    }

    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
    mostrarPerfil();
    limparCampos();
    document.getElementById("loginModal").classList.add("oculto");
}

// Perfil
function mostrarPerfil() {
    const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
    document.getElementById("nomePerfil").value = usuario.nome;
    document.getElementById("emailPerfil").value = usuario.email;
    document.getElementById("fotoPreview").src = usuario.fotoPerfil || "https://via.placeholder.com/100";
    document.getElementById("nomeUsuario").textContent = "👤 " + usuario.nome;
    document.getElementById("areaUsuario").classList.remove("oculto");
    document.querySelector(".login-btn").classList.add("oculto");
    document.querySelector(".cadastrar-btn").classList.add("oculto");
    atualizarSaldo();
}

function atualizarSaldo() {
    const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
    if (usuario && document.getElementById("saldoUsuario")) {
        document.getElementById("saldoUsuario").textContent = usuario.saldo;
    }
}

function abrirPerfil() {
    document.getElementById("perfil").classList.toggle("oculto");
}

function deslogar() {
    localStorage.removeItem("usuarioLogado");
    location.reload();
}

function salvarPerfil() {
    const nome = document.getElementById("nomePerfil").value.trim();
    const fileInput = document.getElementById("fotoPerfil").files[0];
    let usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (!nome) {
        alert("Nome não pode estar vazio.");
        return;
    }

    usuario.nome = nome;

    if (fileInput) {
        const reader = new FileReader();
        reader.onload = function (e) {
            usuario.fotoPerfil = e.target.result;
            atualizarDadosUsuario(usuario, usuarios);
        };
        reader.readAsDataURL(fileInput);
    } else {
        atualizarDadosUsuario(usuario, usuarios);
    }
}

function atualizarDadosUsuario(usuario, usuarios) {
    const index = usuarios.findIndex((u) => u.email === usuario.email);
    usuarios[index] = usuario;
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
    alert("Perfil atualizado!");
    mostrarPerfil();
}

function limparCampos() {
    ["nomeCadastro", "emailCadastro", "senhaCadastro", "emailLogin", "senhaLogin"].forEach((id) => {
        document.getElementById(id).value = "";
    });
}

// Jogo Mines
function abrirJogo(nomeJogo) {
    if (nomeJogo === "mines") {
        document.getElementById("jogoMines").classList.remove("oculto");
        atualizarSaldo();
    } else {
        alert(`O jogo "${nomeJogo}" ainda não está disponível.`);
    }
}

function fecharJogo() {
    document.getElementById("jogoMines").classList.add("oculto");
}

function apostarMines() {
    const valor = parseInt(document.getElementById("valorAposta").value);
    let usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (!valor || valor <= 0) {
        alert("Valor inválido.");
        return;
    }

    if (valor > usuario.saldo) {
        alert("Saldo insuficiente.");
        return;
    }

    usuario.saldo -= valor;
    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
    const index = usuarios.findIndex((u) => u.email === usuario.email);
    usuarios[index] = usuario;
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    atualizarSaldo();
    gerarCampoMinado(valor);
}

function gerarCampoMinado(valorAposta) {
    const campo = document.getElementById("campoMinado");
    campo.innerHTML = "";
    campo.style.display = "grid";
    campo.style.gridTemplateColumns = "repeat(5, 50px)";
    campo.style.gap = "5px";

    for (let i = 0; i < 25; i++) {
        const celula = document.createElement("div");
        celula.classList.add("celula");
        celula.addEventListener("click", () => revelarCelula(celula, valorAposta));
        campo.appendChild(celula);
    }
}

function revelarCelula(celula, valorAposta) {
    if (celula.classList.contains("revelada")) return;

    celula.classList.add("revelada");
    const isBomba = Math.random() < 0.2;
    celula.textContent = isBomba ? "💣" : "💎";
    celula.style.backgroundColor = isBomba ? "#e74c3c" : "#27ae60";

    let usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (isBomba) {
        alert("💥 Você perdeu a rodada!");
        revelarTodasBombas();
    } else {
        usuario.saldo += valorAposta * 1.5;
        localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
        const index = usuarios.findIndex((u) => u.email === usuario.email);
        usuarios[index] = usuario;
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        atualizarSaldo();
        alert("🎉 Você ganhou o dobro!");
    }
}

function revelarTodasBombas() {
    document.querySelectorAll("#campoMinado .celula:not(.revelada)").forEach((celula) => {
        const isBomba = Math.random() < 0.2;
        celula.textContent = isBomba ? "💣" : "💎";
        celula.style.backgroundColor = isBomba ? "#e74c3c" : "#27ae60";
        celula.classList.add("revelada");
    });
}
