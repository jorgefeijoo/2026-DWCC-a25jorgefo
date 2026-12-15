const body = document.body


async function init(params) {

    const input = document.querySelector('input')


    const response = await fetch('15-municipiosCoruna.json')


    let posts = await response.json()


    if (document.querySelector("table")) {
        document.querySelector("table").remove()
    }
    console.log(posts);

    const table = document.createElement("table")
    const tr = document.createElement("tr")
    const thNome = document.createElement("th")
    const thHabitantes = document.createElement("th")
    const thSuperficie = document.createElement("th")
    const thCapital = document.createElement("th")



    thNome.textContent = 'Nome'
    thHabitantes.textContent = 'NHabitantes'
    thSuperficie.textContent = 'Superficie'
    thCapital.textContent = 'Capital'
    tr.append(thNome)
    tr.append(thHabitantes)
    tr.append(thSuperficie)
    tr.append(thCapital)
    table.append(tr)
    body.append(table)


    for (const element of posts) {
        console.log(element);
        const tr = document.createElement("tr")
        const tdNome = document.createElement("td")
        const tdHabitantes = document.createElement("td")
        const tdSuperficie = document.createElement("td")
        const tdCapital = document.createElement("td")



        tdNome.textContent = element.Denominación
        tdHabitantes.textContent = element.Habitantes
        tdSuperficie.textContent = element.Superficie
        tdCapital.textContent = element.Capitalidad





        tr.append(tdNome)
        tr.append(tdHabitantes)
        tr.append(tdSuperficie)
        tr.append(tdCapital)


        table.append(tr)
    }
    table.addEventListener("click", mostrarTodaInfo)

    input.addEventListener('input', buscar)
}

async function mostrarTodaInfo(e) {

    if (e.target.tagName == "TD") {

        const response = await fetch('15-municipiosCoruna.json')

        let posts = await response.json()

        let cadea = ""

        for (const element of posts) {
            const trPulsado = e.target.closest("tr")
            const nombreMunicipio = trPulsado.firstChild.textContent


            if (element.Denominación == nombreMunicipio) {

                mostrarPopup(element)
            }
        }









    }

}

init()

function buscar(params) {

    const tabla = document.querySelector("table")
    const input = document.querySelector('input')




    for (let i = 1; i < tabla.children.length; i++) {
        const element = tabla.children[i];
        if (!element.textContent.toLowerCase().startsWith(input.value)) {
            element.classList.add('oculto')
        } else {
            element.classList.remove('oculto')
        }

    }
}


function mostrarPopup(element) {
    const titulo = document.querySelector("#infoTitulo")
    const datos = document.querySelector("#infoDatos")

    titulo.textContent = element.Denominación
    datos.innerHTML = ""   // vacía los datos del municipio anterior

    for (const clave in element) {
        if (clave === "Denominación") continue   // ya está en el título

        const dt = document.createElement("dt")
        const dd = document.createElement("dd")
        dt.textContent = clave
        dd.textContent = element[clave]
        datos.append(dt, dd)
    }

    document.querySelector("#info").showPopover()
}


