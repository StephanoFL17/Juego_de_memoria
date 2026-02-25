const juego = document.querySelector("#juego");
const botonNuevo = document.querySelector("button");

let primeratarjetaseleccionada = null;
let puntaje = 0;

function iniciarJuego() {
    console.log("Iniciandoel juego");

    const valores = [
    '😝', '😝', '😍', '😍',
    '😁', '😁', '😎', '😎',
    '🥳', '🥳', '😃', '😃',
    '🤩', '🤩', '😉', '😉'
    ];

    valores.sort(function () {
        return Math.random() - 0.5;
    });

    valores.forEach(function (valor) {
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta');
        tarjeta.dataset.valor = valor;

        tarjeta.addEventListener("click", function () {
            if (tarjeta.classList.contains("revelado")) {
                return;
            }
            tarjeta.classList.add("revelado");
            tarjeta.textContent = valor;

            if (!primeratarjetaseleccionada) {
                primeratarjetaseleccionada = tarjeta;
            } else {
                //comparar
                if (primeratarjetaseleccionada.dataset.valor === tarjeta.dataset.valor) {
                    primeratarjetaseleccionada = null;

                    //puntaje = puntaje + 1
                    puntaje++;

                    document.querySelector("#puntaje").textContent = puntaje;
                } else {
                    const tarjetaTemporal = primeratarjetaseleccionada;
                    setTimeout(function () {
                        tarjetaTemporal.classList.remove("revelado");
                        tarjeta.classList.remove("revelado");
                        primeratarjetaseleccionada = null;
                    }, 700);
                }
            }

            if (puntaje == 8) {
                alert("Ganaste!");
            }
        });

        juego.appendChild(tarjeta);
    });
}
iniciarJuego();

botonNuevo.addEventListener("click", function () {
    juego.innerHTML = "";
    iniciarJuego();
});
