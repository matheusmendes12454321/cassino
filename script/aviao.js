let div_caminho = document.getElementById("caminho");
let div_botoes = document.getElementById("botoes");
let aviao = document.getElementById("aviao");
let info = document.getElementById("info");
let div_derrota = document.getElementById("derrota");
let div_vitoria = document.getElementById("vitoria");
let btn_denovo = document.getElementsByClassName("denovo");

let multiplicador = 1.00;
let intervalo = null;
let time = 0;
let comecado = false;
let fim;
let aposta = 0;

div_vitoria.style.display = "none";
div_derrota.style.display = "none";

function atualizarSaldo() {
    const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
    if (usuario) {
        document.querySelectorAll(".saldoUsuario").forEach((el) => {
            el.textContent = usuario.saldo.toFixed(2);
        });
    }
}

function ponto_derrota() {
    return Math.round((Math.random() * 9 + 1) * 100) / 100;
}

function comecar() {
    div_botoes.style.display = "none";
    div_caminho.style.display = "block";
    clearInterval(intervalo);
    time = 0;
    multiplicador = 1.00;
    comecado = true;
    fim = ponto_derrota();
    info.textContent = multiplicador.toFixed(2);
    intervalo = setInterval(aumentar, 100);
}

function apostarAviator() {
    const valor = parseFloat(document.getElementById("valorAposta").value);
    let usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (!usuario) return alert("Faça login para apostar.");
    if (!valor || valor <= 0) return alert("Valor inválido.");
    if (valor > usuario.saldo) return alert("Saldo insuficiente.");

    usuario.saldo -= valor;
    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
    const index = usuarios.findIndex((u) => u.email === usuario.email);
    usuarios[index] = usuario;
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    atualizarSaldo();
    aposta = valor;
    comecar();
}

function aumentar() {
    multiplicador += 0.1;
    time += 1;
    info.textContent = multiplicador.toFixed(2);

    const a = time / 2

    const x = time * 15
    const y = a**2
    //const y = -0.5 * Math.sqrt(x) * 15
    aviao.style.transform = `translate(${x}px, ${-y}px)`;

    let rastro = document.createElement('div')
    rastro.setAttribute('class', 'rastro')
    rastro.style.left = `${x}px`
    rastro.style.bottom = `${y + 150}px`
    div_caminho.append(rastro)


    if (multiplicador >= fim || x > 600) final(false);
}

function retirar() {
    if (comecado) final(true);
}

function final(resultado) {
    clearInterval(intervalo);
    comecado = false;

    if (resultado) {
        div_vitoria.style.display = "flex";
        document.getElementById("msg_ganho").textContent = `Você multiplicou seus ganhos por ${multiplicador.toFixed(2)}x`;
        let usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const ganho = aposta * multiplicador;

        usuario.saldo += ganho;
        localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
        const index = usuarios.findIndex((u) => u.email === usuario.email);
        usuarios[index] = usuario;
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        atualizarSaldo();
    } else {
        div_derrota.style.display = "flex";
    }
}

Array.from(btn_denovo).forEach((btn) => {
    btn.addEventListener("click", () => window.location.reload());
});

atualizarSaldo();
