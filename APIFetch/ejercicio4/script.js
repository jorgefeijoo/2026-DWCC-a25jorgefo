const input = document.getElementById("idJugador")
const boton = document.getElementById("buscar")
const imagen = document.getElementById("imagen")
const nombre = document.getElementById("nombre")

function generarJugador() {
    const url = "https://raw.githubusercontent.com/vitorfdl/game-inazuma-eleven/master/src/assets/data/players.json"

    const id = Number(input.value)

    fetch(url)
        .then(response => response.json())
        .then(data => {
            const jugador = data.find(jugador => jugador.id === id)

            if (jugador) {
                imagen.src = jugador.Image
                nombre.textContent = jugador.Name
                imagen.alt = jugador.Name
            }
        })
        .catch(error => console.log(error))
}

boton.addEventListener("click", generarJugador)