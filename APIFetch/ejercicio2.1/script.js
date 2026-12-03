const body = document.body
const boton = document.querySelector("button")
const table = document.createElement("table")

function init(params) {
    let url = 'https://jsonplaceholder.typicode.com/todos?_limit=10)'


    fetch(url)
        .then((response) => {
            let respuesta = response.json()
            return respuesta
        })
        .then((data) => {
            if (document.querySelector("table")) {
                document.querySelector("table").remove()
            }

            const tr = document.createElement("tr")
            const thuserId = document.createElement("th")
            const thId = document.createElement("th")
            const thTitle = document.createElement("th")
            const thBody = document.createElement("th")
            thuserId.textContent = 'userId'
            thId.textContent = 'id'
            thTitle.textContent = 'title'
            thBody.textContent = 'completed'
            tr.append(thuserId)
            tr.append(thId)
            tr.append(thTitle)
            tr.append(thBody)
            table.append(tr)
            body.append(table)


            for (const element of data) {

                let tr = crearFilaTarefa(element)

                table.append(tr)
            }
        })
}

function crearFilaTarefa(tarefa) {
    console.log(tarefa);
    const tr = document.createElement("tr")
    const tduserId = document.createElement("td")
    const tdId = document.createElement("td")
    const tdTitle = document.createElement("td")
    const tdCompleted = document.createElement("td")

    if (tarefa.completed) {
        tr.classList.toggle('completadas')
    }

    tduserId.textContent = tarefa.userId
    tdId.textContent = tarefa.id
    tdTitle.textContent = tarefa.title
    tdCompleted.textContent = tarefa.completed

    tr.append(tduserId)
    tr.append(tdId)
    tr.append(tdTitle)
    tr.append(tdCompleted)
    return tr
}

function createPost(post) {
    let options = {
        method: 'POST',
        body: JSON.stringify(post),
        headers: {
            'Content-Type': 'application/json',
        },
    };
    const myRequest = new Request(
        'https://jsonplaceholder.typicode.com/todos?_limit=10)',
        options
    );
    fetch(myRequest)
        .then((response) => response.json())
        .then((data) => {
            console.log(data)
            let tr = crearFilaTarefa(data);
            table.append(tr)
        });
}


function añadirElementos(params) {
    const input = document.querySelector('input')
    createPost({ userId: 1, title: input.value, completed: false })
    input.value = ''

}


init()
boton.addEventListener('click', añadirElementos)



