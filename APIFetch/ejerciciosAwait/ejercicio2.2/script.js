const body = document.body


async function init(params) {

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
}

async function mostrarTodaInfo(e) {

    if (e.target.tagName == "TD") {
         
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
    const thComunidadAutonoma = document.createElement("th")
    const thCodigoCA = document.createElement("th")
    const thCodigoProvincia = document.createElement("th")
    const thProvincia = document.createElement("th")
    const thNumeroInscripcion = document.createElement("th")
    const thCodigoMunicipio = document.createElement("th")
    const thFechaInscripcion = document.createElement("th")
    const thDensidad = document.createElement("th")



    thNome.textContent = 'Nome'
    thHabitantes.textContent = 'NHabitantes'
    thSuperficie.textContent = 'Superficie'
    thCapital.textContent = 'Capital'
    thComunidadAutonoma.textContent = 'Comunidad Autonoma'
    thCodigoCA.textContent = 'Codigo CA'
    thCodigoProvincia.textContent = ' Codigo Provincia'
    thProvincia.textContent = 'Provincia'
    thNumeroInscripcion.textContent = 'Numero inscripcion'
    thCodigoMunicipio.textContent = 'Codigo de municipio'
    thFechaInscripcion.textContent = 'Fecha de inscripcion'
    thDensidad.textContent = 'Densidad'


    tr.append(thNome)
    tr.append(thHabitantes)
    tr.append(thSuperficie)
    tr.append(thCapital)
    tr.append(thComunidadAutonoma)
    tr.append(thCodigoCA)
    tr.append(thCodigoProvincia)
    tr.append(thProvincia)
    tr.append(thNumeroInscripcion)
    tr.append(thCodigoMunicipio)
    tr.append(thFechaInscripcion)
    tr.append(thDensidad)







    table.append(tr)
    body.append(table)


    for (const element of posts) {
        console.log(element);
        const tr = document.createElement("tr")
        const tdNome = document.createElement("td")
        const tdHabitantes = document.createElement("td")
        const tdSuperficie = document.createElement("td")
        const tdCapital = document.createElement("td")
        const tdComunidadAutonoma = document.createElement("td")
        const tdCodigoCA = document.createElement("td")
        const tdCodigoProvincia = document.createElement("td")
        const tdProvincia = document.createElement("td")
        const tdNumeroInscripcion = document.createElement("td")
        const tdCodigoMunicipio = document.createElement("td")
        const tdFechaInscripcion = document.createElement("td")
        const tdDensidad = document.createElement("td")


        tdNome.textContent = element.Denominación
        tdHabitantes.textContent = element.Habitantes
        tdSuperficie.textContent = element.Superficie
        tdCapital.textContent = element.Capitalidad
        tdComunidadAutonoma.textContent = element["Comunidad Autónoma"]
        tdCodigoCA.textContent = element["Código de CA"]
        tdCodigoProvincia.textContent = element["Codigo Provincia"]
        tdProvincia.textContent = element["Provincia"]
        tdNumeroInscripcion.textContent = element["Número de inscripción"]
        tdCodigoMunicipio.textContent = element["Codigo Municipio"]
        tdFechaInscripcion.textContent = element["Fecha de inscripción"]
        tdDensidad.textContent = element["Densidad"]




        tr.append(tdNome)
        tr.append(tdHabitantes)
        tr.append(tdSuperficie)
        tr.append(tdCapital)
        tr.append(tdComunidadAutonoma)
        tr.append(tdCodigoCA)
        tr.append(tdCodigoProvincia)
        tr.append(tdProvincia)
        tr.append(tdNumeroInscripcion)
        tr.append(tdCodigoMunicipio)
        tr.append(tdFechaInscripcion)
        tr.append(tdDensidad)


        table.append(tr)



    }
    }

   

}

init()