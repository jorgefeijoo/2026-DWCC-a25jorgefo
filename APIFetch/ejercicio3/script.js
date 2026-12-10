function generarPokemon(params) {
    let numeroRandom = Math.floor(Math.random() * 1000) + 1

    let promesa = fetch(`https://pokeapi.co/api/v2/pokemon/${numeroRandom}`)

    promesa
        .then((response) => response.json())
        .then((data) => {
            console.log(data)
            const body = document.body
            const nombre = document.createElement("h2")
            nombre.textContent = data.name
            body.append(nombre)
            const imagen = document.createElement('img')
            //imagen.classList.add('estiloImagen')
            imagen.src = data.sprites.other.home.front_shiny

            const ul = document.createElement("ul")
            for (const element of data.abilities) {
                let promesa = fetch(element.ability.url)
                promesa
                    .then((response) => response.json())
                    .then((data) => {
                        const li = document.createElement("li")
                        const enlace = document.createElement("a")
                        enlace.href = element.ability.url
                        enlace.append(li)
                        li.textContent = element.ability.name + " - " + data.names[5].name
                        ul.append(enlace)
                    })


            }
            body.append(ul)
            body.append(imagen)
        }
        )
}

generarPokemon()