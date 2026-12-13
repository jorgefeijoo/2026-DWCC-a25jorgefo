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
    thNome.textContent = 'nome'
    thHabitantes.textContent = 'nHabitantes'
    thSuperficie.textContent = 'superficie'
    thCapital.textContent = 'capital'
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
        const tdSupercie = document.createElement("td")
        const tdCapital = document.createElement("td")


        tdNome.textContent = element.Denominación
        tdHabitantes.textContent = element.Habitantes
        tdSupercie.textContent = element.Superficie
        tdCapital.textContent = element.Capitalidad

        tr.append(tdNome)
        tr.append(tdHabitantes)
        tr.append(tdSupercie)
        tr.append(tdCapital)

        table.append(tr)



    }
}

init()