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
            const thBorrar = document.createElement("th")
            thuserId.textContent = 'userId'
            thId.textContent = 'id'
            thTitle.textContent = 'title'
            thBody.textContent = 'completed'
            thBorrar.textContent = 'borrar'
            tr.append(thuserId)
            tr.append(thId)
            tr.append(thTitle)
            tr.append(thBody)
            tr.append(thBorrar)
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
    tr.dataset.id = tarefa.id
    const tduserId = document.createElement("td")
    const tdId = document.createElement("td")
    const tdTitle = document.createElement("td")
    const tdCompleted = document.createElement("td")
    const tdX = document.createElement("td")
    const botonEliminar = document.createElement("button")
    botonEliminar.textContent = 'X'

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
    tdX.append(botonEliminar)
    tr.append(tdX)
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
    if (input.value != '') {
        createPost({ userId: 1, title: input.value, completed: false })
    }

    input.value = ''

}

function eliminarElemento(e) {
    if (e.target.tagName == 'BUTTON') {
        const id = e.target.closest('tr').dataset.id
        fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
            method: 'DELETE',
        })
            .then(response => response.json())
        e.target.closest('tr').remove()
    }
}

function cambiarEstado(e) {
    if (e.target.parentElement.tagName == 'TR') {
        const fila = e.target.closest('tr')
        const id = fila.dataset.id
        let status = fila.children[3].textContent == 'true'


        if (status) {
            status = false
        } else {
            status = true
        }

        fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
            method: 'PUT',
            body: JSON.stringify({
                id: id,
                completed: status
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
            .then(response => response.json())
            .then(data => {
                fila.children[3].textContent = data.completed
                fila.classList.toggle('completadas', data.completed)
            })

    }

}



init()
table.addEventListener('click', cambiarEstado)
table.addEventListener('click', eliminarElemento)
boton.addEventListener('click', añadirElementos)



