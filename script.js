// alert('Hello coders!')
// const name = prompt('Insert your name: ')
// alert(`Welcome ${name}`)
const coderUrl = 'http://localhost:3000/coders';


// // URL de la API de Rick and Morty
// const rickUrl = 'https://rickandmortyapi.com/api/character';

// Función asíncrona para obtener los datos de la API
async function getData(url) {

    // fetch hace la petición HTTP a la API
    const response = await fetch(url);
    // Convertimos la respuesta a formato JSON
    // y extraemos únicamente la propiedad "results"
    const { results } = await response.json();
    // Mostramos los resultados en consola
    console.log(results);

    // Seleccionamos el UL del HTML donde se insertarán las cards
    const ulCoder = getElementById('name');
    // Recorremos cada coder del arreglo results / Agregamos dinámicamente contenido HTML dentro del UL
    results.forEach((coder) => { ulCoder.innerHTML += `<!-- Card del coder-->
            <li class="bg-gray-800 text-white p-4 rounded-xl">
                <!-- Imagen del coder -->
                <img src="https://cdn.pixabay.com/photo/2025/08/26/11/57/icon-9798049_1280.png" class="w-full rounded-lg">
                <!-- Nombre del coder -->
                <h2 class="text-center mt-2 font-bold">${coder.name}</h2>
            </li>
        `;
    });
}
async function getCoder(url) {

    const response = await fetch(url);
    const data = await response.json();
    const isReal = prompt('Type your name: ');
    const found = data.find(coder => coder.name === isReal);
    let status = found ? 'Se encontró el nombre': 'La información no está registrada';
    alert(status);

}
//Login
async function logIn(urlL) {
    const response = await fetch(urlL);
    const idData = await response.json();
    const user = prompt('Type your user: ');
    const password = prompt('Type your password: ');
    const foundPassword = idData.find(number => number.id === password);
    const foundUser = idData.find(userName => userName.name === user);
    
    if (foundUser && foundPassword){
        alert("Bienvenido, sesión iniciada con éxito");
    }
    else {
        alert("Usuario o contraseña incorrectos");
        logIn(coderUrl)
    }
    // let status = foundPassword && foundUser ? 'Bienvenido' : 'Usuario o contraseña incorrectas';
    // alert(status);
}
//Llamamos la función y le pasamos la URL de la API o la información de los coders en este caso

async function name(params) {
    console.log("HI, welcome")
}
getCoder(coderUrl);
logIn(coderUrl);
getData(coderUrl);

