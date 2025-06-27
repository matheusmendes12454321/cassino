document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.querySelector(".login-btn");
  const cadastroBtn = document.querySelector(".cadastrar-btn");
  const loginModal = document.getElementById("loginModal");
  const cadastroModal = document.getElementById("cadastroModal");
  const fecharBtns = document.querySelectorAll(".fechar");

  window.abrirLoginModal = function () {
    loginModal.classList.remove("oculto");
    cadastroModal.classList.add("oculto");
  };

  window.abrirCadastroModal = function () {
    cadastroModal.classList.remove("oculto");
    loginModal.classList.add("oculto");
  };

  loginBtn.addEventListener("click", abrirLoginModal);
  cadastroBtn.addEventListener("click", abrirCadastroModal);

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
  if (usuario) {
    document.querySelectorAll(".saldoUsuario").forEach(el => {
      el.textContent = usuario.saldo.toFixed(2);
    });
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
      mostrarPerfil();
    };
    reader.readAsDataURL(fileInput);
  } else {
    atualizarDadosUsuario(usuario, usuarios);
    mostrarPerfil();
  }
}

function atualizarDadosUsuario(usuario, usuarios) {
  const index = usuarios.findIndex((u) => u.email === usuario.email);
  usuarios[index] = usuario;
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
  alert("Perfil atualizado!");
}

function limparCampos() {
  ["nomeCadastro", "emailCadastro", "senhaCadastro", "emailLogin", "senhaLogin"].forEach((id) => {
    document.getElementById(id).value = "";
  });
}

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


let bombas = new Set();
let jogoAtivo = false;

function apostarMines() {
  const valor = parseInt(document.getElementById("valorAposta").value);
  let usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  if (!usuario) {
    alert("Faça login para apostar.");
    return;
  }

  if (!valor || valor <= 0) {
    alert("Valor inválido.");
    return;
  }

  if (valor > usuario.saldo) {
    alert("Saldo insuficiente.");
    return;
  }

  usuario.saldo -= valor;
  atualizarSaldo();

  const index = usuarios.findIndex((u) => u.email === usuario.email);
  usuarios[index] = usuario;
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  localStorage.setItem("usuarioLogado", JSON.stringify(usuario));

  iniciarJogoMines(valor);
}

function iniciarJogoMines(valorAposta) {
  jogoAtivo = true;
  bombas.clear();

  const campo = document.getElementById("campoMinado");
  campo.innerHTML = "";
  campo.style.display = "grid";
  campo.style.gridTemplateColumns = "repeat(5, 60px)";
  campo.style.gap = "10px";

  while (bombas.size < 5) {
    bombas.add(Math.floor(Math.random() * 25));
  }

  for (let i = 0; i < 25; i++) {
    const celula = document.createElement("div");
    celula.classList.add("celula");
    celula.dataset.index = i;
    celula.addEventListener("click", () => revelarCelula(celula, valorAposta));
    campo.appendChild(celula);
  }
}

function revelarCelula(celula, valorAposta) {
  if (!jogoAtivo) return; 
  if (celula.classList.contains("revelada")) return;

  celula.classList.add("revelada");
  const index = parseInt(celula.dataset.index);
  const isBomba = bombas.has(index);

  celula.textContent = isBomba ? "💣" : "💎";
  celula.style.backgroundColor = isBomba ? "#e74c3c" : "#27ae60";

  let usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  if (isBomba) {
    alert("💥 Você perdeu a rodada!");
    revelarTodasBombas();
    jogoAtivo = false;
  } else {
    usuario.saldo += valorAposta * 1.5;
    const indexUsuario = usuarios.findIndex((u) => u.email === usuario.email);
    usuarios[indexUsuario] = usuario;
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
    atualizarSaldo();
    alert("🎉 Você ganhou!");
  }
}

function revelarTodasBombas() {
  document.querySelectorAll("#campoMinado .celula").forEach((celula) => {
    const index = parseInt(celula.dataset.index);
    if (bombas.has(index)) {
      celula.textContent = "💣";
      celula.style.backgroundColor = "#e74c3c";
    }
    celula.classList.add("revelada");
  });
}
