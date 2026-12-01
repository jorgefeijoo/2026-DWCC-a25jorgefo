function devolver(params) {
    let promise = new Promise(function (resolve) {
        setTimeout(() => resolve(params), 3000);
    })

    return promise
}

let promesa = devolver(2)

promesa.then(console.log)

