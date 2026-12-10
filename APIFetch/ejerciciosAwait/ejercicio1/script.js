async function loadJson(url) {
    try {
        let respuesta = await fetch(url)
        if (respuesta.ok) {
            const data = await respuesta.json()
            return data
        } else {
            throw new Error(respuesta.status)
        }
    } catch (error) {
        return error

    }
}
loadJson("https://no-such-user.json");

// data.then((data) => console.log(data))



// function loadJson(url) {
//     return fetch(url).then((response) => {
//         if (response.status == 200) {
//             return response.json();
//         } else {
//             throw new Error(response.status);
//         }
//     });
// }
// loadJson('https://no-such-user.json').catch(console.log);