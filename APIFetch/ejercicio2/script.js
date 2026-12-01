const boton = document.querySelector("button")

function xerar(params) {
    let promesa = fetch('https://randomuser.me/api/')

    promesa.then((response) => {
        return response.json()
    }).then((data) => {
        const nombre = document.getElementById("nombre")
        const email = document.getElementById("email")
        const phone = document.getElementById("phone")
        const location = document.getElementById("location")
        const age = document.getElementById("age")
        const imagen = document.getElementById("imagen")
        for (const element of data.results) {
            nombre.textContent = element.name.first + ' ' + element.name.last
            email.textContent = element.email
            phone.textContent = element.phone
            location.textContent = element.location.country + ' , ' + element.location.city
            age.textContent = element.dob.age
            imagen.src = element.picture.large


        }
    })
}



function init(params) {
    xerar()
    boton.addEventListener('click', xerar)
}

init()
