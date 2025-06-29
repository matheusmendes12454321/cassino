let baralho = []
let mao_player = []
let mao_bot = []

let area = document.getElementById('parte_player')
let mesa = document.getElementById('mesa')

cartas()



console.log(baralho)

function iniciar_jogo(){
    cartas()
    area.innerHTML = ""
    mao_player = []
    mao_bot = []

    mao_player = gerar_mao()
    mao_bot = gerar_mao()

    document.getElementById("test_mao1").textContent = `Mão Player: ${mao_player[0].nome}, ${mao_player[1].nome}, ${mao_player[2].nome}`
    document.getElementById("test_mao2").textContent = `Mão Bot: ${mao_bot[0].nome}, ${mao_bot[1].nome}, ${mao_bot[2].nome}`

    criar_carta(mao_player[0])
    criar_carta(mao_player[1])
    criar_carta(mao_player[2])

    rodada1()

}
function gerar_mao(){
    let mao = []
    for(i = 0; i < 3; i++){
        let n = Math.floor(Math.random() * baralho.length)
        mao.push(baralho[n])
        baralho.splice(n, i)
    }
    return mao
}

function criar_carta(carta){
    let div = document.createElement('div')
    div.setAttribute('class', 'cartas_div')
    div.addEventListener('click', () => {
        jogar_carta(div, carta)
    })
    
    let h1 = document.createElement('h1')
    h1.textContent = carta.nome

    div.append(h1)
    area.append(div)
}

function jogar_carta(carta, obj){
    area.removeChild(carta)
    mesa.innerHTML = ""
    mesa.append(carta)
    return obj
}




function cartas(){
    const zap = {
        valor: 1,
        nome: "zap"
    }
    const sete_copas = {
        valor: 2,
        nome: "sete copas"
    }
    const espadilha = {
        valor: 3,
        nome: "espadilha"
    }
    const sete_ouro = {
        valor: 4,
        nome: "sete ouro"
    }
    const tres = {
        valor: 5,
        nome: "três"
    }
    const dois = {
        valor: 6,
        nome: "dois"
    }
    const as = {
        valor: 7,
        nome: "às"
    }
    const k = {
        valor: 8,
        nome: "k"
    }
    const q = {
        valor: 9,
        nome: "q"
    }
    const j = {
        valor: 10,
        nome: "j"
    }

    baralho.push(zap)
    baralho.push(sete_copas)
    baralho.push(espadilha)
    baralho.push(sete_ouro)
    baralho.push(tres)
    baralho.push(tres)
    baralho.push(tres)
    baralho.push(dois)
    baralho.push(dois)
    baralho.push(dois)
    baralho.push(dois)
    baralho.push(as)
    baralho.push(as)
    baralho.push(as)
    baralho.push(k)
    baralho.push(k)
    baralho.push(k)
    baralho.push(k)
    baralho.push(q)
    baralho.push(q)
    baralho.push(q)
    baralho.push(q)
    baralho.push(j)
    baralho.push(j)
    baralho.push(j)
    baralho.push(j)
}