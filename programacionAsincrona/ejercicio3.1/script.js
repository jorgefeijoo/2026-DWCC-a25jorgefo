function devolver(params) {
    let promise = new Promise(function (resolve, reject) {
        if (isNaN(Number(params))) {
            reject(new Error('O parametro non e un numero'))
        } else if (params % 2 == 0) {
            setTimeout(() => {
                reject(new Error('Par'))
            }, 2000)
        } else {
            setTimeout(() => resolve('impar'), 1000)
        }
    })

    return promise
}

let promesa = devolver("2")

promesa.then((data) => console.log(data),
    (error) => console.log(error))


