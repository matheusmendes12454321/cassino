const slot1 = document.getElementById("slot1")
const slot2 = document.getElementById("slot2")
const slot3 = document.getElementById("slot3")
const simbolos  = ["🍒", "🍋", "🍊", "🍉", "⭐", "🔔"]

function girar(){
    slot1.textContent = simbolos[Math.floor(Math.random() * simbolos.length)]
    slot2.textContent = simbolos[Math.floor(Math.random() * simbolos.length)]
    slot3.textContent = simbolos[Math.floor(Math.random() * simbolos.length)]
    if(slot1.textContent == slot2.textContent && slot2.textContent == slot3.textContent){
        document.getElementById("mensagem").textContent = "Você Ganhou"
    }
    else{
        document.getElementById("mensagem").textContent = "Fumo no Cê"
    }
}