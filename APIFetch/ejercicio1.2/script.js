const boton = document.querySelector("button")
const input = document.querySelector('input')
const body = document.body



function realizarPeticion() {

    let url = 'http://jsonplaceholder.typicode.com/posts?userId='
    const id = input.value
    url = url + id



    fetch(url)
        .then((response) => {
            let posts = response.json()
            return posts
        })
        .then((posts) => {
            if (document.querySelector("table")) {
                document.querySelector("table").remove()
            }
            console.log(posts);
            const table = document.createElement("table")
            const tr = document.createElement("tr")
            const thuserId = document.createElement("th")
            const thId = document.createElement("th")
            const thTitle = document.createElement("th")
            const thBody = document.createElement("th")
            thuserId.textContent = 'userId'
            thId.textContent = 'id'
            thTitle.textContent = 'title'
            thBody.textContent = 'body'
            tr.append(thuserId)
            tr.append(thId)
            tr.append(thTitle)
            tr.append(thBody)
            table.append(tr)
            body.append(table)


            for (const element of posts) {
                console.log(element);
                const tr = document.createElement("tr")
                const tduserId = document.createElement("td")
                const tdId = document.createElement("td")
                const tdTitle = document.createElement("td")
                const tdBody = document.createElement("td")


                tduserId.textContent = element.userId
                tdId.textContent = element.id
                tdTitle.textContent = element.title
                tdBody.textContent = element.body

                tr.append(tduserId)
                tr.append(tdId)
                tr.append(tdTitle)
                tr.append(tdBody)

                table.append(tr)



            }
        });





}




boton.addEventListener('click', realizarPeticion)

