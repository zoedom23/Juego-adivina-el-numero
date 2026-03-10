let numeroSecreto = Math.floor(Math.random() * 50) + 1;

function adivinar() {
    let numeroUsuario = document.getElementById("numeroUsuario").value;
    let mensaje = document.getElementById("mensaje");

    if(numeroUsuario == numeroSecreto) {
        mensaje.textContent = "🎉 ¡Correcto! Adivinaste el numero"; 
    } else if(numeroUsuario < numeroSecreto){
        mensaje.textContent = "📈 El numero es mas alto";
    } else {
        mensaje.textContent = "📉 El numero es mas bajo";
    }
}