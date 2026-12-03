const boton = document.querySelector("button")
const input = document.querySelector('input')

function realizarPeticion(params) {
    let url = 'http://jsonplaceholder.typicode.com/posts?userId='
    const id = input.value
    console.log(id);
    url = url + id
    console.log(url);


    fetch(url)
        .then((response) => response.json())
        .then((data) => console.log(data))
}

boton.addEventListener('click', realizarPeticion)

