
function escribirNumero(desde, ata) {

    const timeoutID = setInterval(() => {
        console.log(desde);
        if (desde == ata) {
            clearTimeout(timeoutID)
        } else {
            desde++
        }
    }, 1000);

}

escribirNumero(1, 9)