const urlBase = 'https://api.openweathermap.org/data/2.5/weather'  // URL base de la API de OpenWeatherMap

const API_KEY = 'e2da55cd398ce1c87b49ef8ffa5bff4e'  // API KEY de OpenWeatherMap

const difKelvin = 273.15;  // Diferencia entre Kelvin y Celsius

document.getElementById('botonBuscar').addEventListener('click', () => {
    const ciudad = document.getElementById('inputCiudad').value;
    if (ciudad) {
        fetchWeather(ciudad);
    } else {
        alert('Por favor, ingrese una ciudad valida');
    }
});

function fetchWeather(ciudad) {
    fetch(`${urlBase}?q=${ciudad}&appid=${API_KEY}&lang=es`)
    .then(data => data.json())  // Convertir la respuesta a JSON
    .then(data => {
        showWeather(data);  // Mostrar la respuesta en la consola
    })
    .catch(error => {
        console.log(error);  // Mostrar el error en la consola
    });
}

function showWeather(data) {
    const responseData = document.getElementById('responseData');
    responseData.innerHTML = ''

    const ciudadNombre = data.name;
    const nombrePais = data.sys.country;
    const temperatura = Math.round(data.main.temp - difKelvin);
    const humedad = data.main.humidity;
    const descripcion = data.weather[0].description;
    const icono = data.weather[0].icon;

    const ciudadHtml = `
    <h2>${ciudadNombre}, ${nombrePais}</h2>
    <p>Temperatura: ${temperatura}°C</p>
    <p>Humedad: ${humedad}%</p>
    <p>Descripción: ${descripcion}</p>
    <img src="http://openweathermap.org/img/wn/${icono}.png" alt="${descripcion}">
    `;
    responseData.innerHTML = ciudadHtml;

}

