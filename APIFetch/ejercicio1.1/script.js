const promesa = fetch('superheroes.json')
const header = document.querySelector("header")
const section = document.querySelector("section")



promesa.then((response) => {
    return response.json()
}).then((data) => {
    const h1 = document.createElement("h1")
    h1.textContent = data.squadName
    header.append(h1)
    const parrafo = document.createElement("p")
    let cadena = 'Hometown: ' + data.homeTown + ' // Formed: ' + data.formed
    parrafo.textContent = cadena
    header.append(parrafo)

    for (let i = 0; i < data.members.length; i++) {
        const element = data.members[i];
        const h2 = document.createElement("h2")
        const parrafo1 = document.createElement("p")
        const parrafo2 = document.createElement("p")
        const parrafo3 = document.createElement("p")
        const article = document.createElement("article")
        const ul = document.createElement("ul")
        const li = document.createElement("li")
        h2.textContent = element.name
        article.append(h2)


        parrafo1.textContent = 'Secret identity: ' + element.secretIdentity
        article.append(parrafo1)

        parrafo2.textContent = 'Age: ' + element.age
        article.append(parrafo2)

        parrafo3.textContent = 'Superporwers: '
        article.append(parrafo3)





        for (const power of element.powers) {
            const li = document.createElement("li");
            li.textContent = power;
            ul.append(li);
        }

        article.append(ul)
        section.append(article)

    }
})






