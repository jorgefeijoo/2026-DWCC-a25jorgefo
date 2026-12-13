async function generarPokemon(params) {
    let numeroRandom = Math.floor(Math.random() * 1000) + 1

    let promesa = await fetch(`https://pokeapi.co/api/v2/pokemon/${numeroRandom}`)
    const datos = await promesa.json()
    console.log(datos)
    const body = document.body
    const nombre = document.createElement("h2")
    nombre.textContent = datos.name
    body.append(nombre)
    const imagen = document.createElement('img')
    //imagen.classList.add('estiloImagen')
    imagen.src = datos.sprites.other.home.front_shiny

    const ul = document.createElement("ul")
    for (const element of datos.abilities) {
        let promesa = await fetch(element.ability.url)
        const respuesta = await promesa.json()

        const li = document.createElement("li")
        const enlace = document.createElement("a")
        enlace.href = element.ability.url
        enlace.append(li)
        li.textContent = element.ability.name + " - " + respuesta.names[5].name
        ul.append(enlace)
    }
    body.append(ul)
    body.append(imagen)


}

generarPokemon()