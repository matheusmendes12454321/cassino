let btn_play = document.getElementById("play")
let div_caminho = document.getElementById("caminho")
let div_botoes = document.getElementById("botoes")
let aviao = document.getElementById("aviao")
let info = document.getElementById("info")
let div_derrota = document.getElementById("derrota")
let div_vitoria = document.getElementById("vitoria")
let btn_sair = document.getElementById("sair")
let btn_denovo = document.getElementsByClassName("denovo")
let btn_sacar = document.getElementById("sacar")

btn_play.addEventListener('click', comecar)
//btn_sacar.addEventListener('click', retirar)
//.addEventListener('click', comecar)

let multiplicador = 1.00
let intervalo = null
let time = 0
let comecado = false
let fim
let aposta

function ponto_derrota(){
    return Math.round((Math.random() * 9 + 1) * 100) / 100;
}

function comecar(){
    div_botoes.style.display = "none"
    div_caminho.style.display = "flex"
    if(intervalo){
        clearInterval(intervalo)
    }
    time = 0
    multiplicador = 1.00
    comecado = true

    aposta = document.getElementById("aposta").value

    fim = parseFloat(ponto_derrota())
    info.textContent = `${multiplicador.toFixed(2)}`

    intervalo = setInterval(aumentar, 100)
}

function aumentar() {

    let rastro = document.createElement('div')
    rastro.setAttribute('class', 'rastro')

    multiplicador += 0.1
    time += 1
    info.textContent = `${multiplicador.toFixed(2)}`

    const x = time * 10
    const y = -0.5 * Math.sqrt(x) * 15

    rastro.style.left = `${x}px`
    rastro.style.bottom = `${-y + 150}px`
    div_caminho.append(rastro)

    aviao.style.transform = `translate(${x}px, ${y}px)`
    if (multiplicador >= fim || x > 600) {
        final(false);
    }
}

function retirar(){
    if(comecado){
        final(true)
    }
}

function final(resultado){
    clearInterval(intervalo)
    intervalo = null
    comecado = false
    if(resultado){
        div_vitoria.style.display = "flex"
        document.getElementById("msg_ganho").textContent = `Você multiplicou seus ganhos por ${multiplicador.toFixed(2)}x`
        console.log(`valor ganho: ${(aposta * multiplicador).toFixed(2)}`)
    }
    else{
        div_derrota.style.display = "flex"
    }
}
