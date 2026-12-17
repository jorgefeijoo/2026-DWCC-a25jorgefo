
async function crearTarefa() {
    try {
        const tarefa = document.querySelector('input')

        const newPost = { title: tarefa.value, completada: false };
        let response = await fetch('http://localhost:3000/tarefas', {
            method: 'POST',
            body: JSON.stringify(newPost),
            headers: { 'Content-type': 'application/json;charset=utf-8' },
        });

        tarefa.value = ''



    } catch (error) {
        console.log('Erro ' + error);
    }

}

async function leerTareas(params) {
    const ul = document.createElement('ul')
    const body = document.body
    let response = await fetch('http://localhost:3000/tarefas')

    const data = await response.json()
    for (const element of data) {
        const botonBorrar = document.createElement('button')
        const botonCompletar = document.createElement('button')
        const li = document.createElement('li')
        if (!element.completada) {
            botonCompletar.textContent = 'Completar Tarefa'
        } else {
            botonCompletar.textContent = 'Descompletar Tarefa'
        }
        botonBorrar.textContent = 'X'
        li.dataset.id = element.id
        li.textContent = element.title
        li.append(botonBorrar)
        li.append(botonCompletar)
        ul.append(li)
    }
    body.append(ul)

    ul.addEventListener('click', borrarTarefas)
    ul.addEventListener('click', editarTarefas)

}

async function borrarTarefas(e) {
    if (e.target.tagName == 'BUTTON') {
        e.target.closest('li').remove()
        const id = e.target.closest('li').dataset.id
        console.log(id);

        let response = await fetch(`http://localhost:3000/tarefas/${id}`, {
            method: 'DELETE',
        });

    }
}

async function editarTarefas(e) {
    if (e.target.tagName == 'BUTTON') {
        let post
        e.target.closest('li').dataset.id
        const id = e.target.closest('li').dataset.id
        let peticionGet = await fetch(`http://localhost:3000/tarefas/${id}`)
        if (peticionGet.completada) {
            post = { id: id, completada: false };
        } else {
            post = { id: id, completada: true };

        }



        let response = await fetch(`http://localhost:3000/posts/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(post),
            headers: {
                'Content-type': 'application/json;charset=utf-8',
            },
        });


    }
}



const boton = document.querySelector('button')
boton.addEventListener('click', crearTarefa)
leerTareas()