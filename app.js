const axios = require('axios');
const prompt = require('prompt-sync')({ sigint: true });

const pais = prompt('Por favor, ingrese el nombre de un pais: ');

if (!pais) {
  console.log('Ingrese un país válido.');
  process.exit(1);
}

const url = `https://restcountries.com/v3.1/name/${pais}`;

axios.get(url)
  .then(response => {
    const data = response.data[0];

    console.log(`País: ${data.name.common}`);
    console.log(`Capital: ${data.capital ? data.capital[0] : 'No disponible'}`);
    console.log(`Región: ${data.region.toLocaleString()}`);
  })
  .catch(error => {
    console.error('\Disculpe, no se encontró información.');
  });
