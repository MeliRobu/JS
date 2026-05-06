// alert('Hello coders!')
// const name = prompt('Insert your name: ')
// alert(`Welcome ${name}`)

const rickUrl = 'https://rickandmortyapi.com/api/character'

async function getData(url){ //url es un parámetro
    const response = await fetch(url)
    const {results} =  await response.json()
    const statusAlive = results.filter((character) => character.status === 'Alive');
    console.log({statusAlive});
    //console.log(response);
    //console.log(url);
}
getData(rickUrl) //argumento pasado - rickUrl

