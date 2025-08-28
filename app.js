const apiKey = "f7d733761e34e1ec9403c7f04b372b35"; // ⚠️ poné tu API key de OpenWeather
const button = document.getElementById("check");
const result = document.getElementById("result");

button.addEventListener("click", async () => {
    const city = document.getElementById("city").value;

    try {
        // 1. Obtener clima desde OpenWeather
        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        if (weatherData.cod !== 200) {
            result.innerHTML = "❌ No se pudo obtener información.";
            return;
        }

        // 2. Calcular hora local
        const timezone = weatherData.timezone; // segundos desde UTC
        const localTime = new Date(Date.now() + timezone * 1000 - new Date().getTimezoneOffset() * 60000);

        // 3. Mostrar resultado
        result.innerHTML = `
      🌍 Ciudad: ${city} <br>
      🕒 Hora: ${localTime.toLocaleTimeString()} <br>
      🌡️ Temperatura: ${weatherData.main.temp} °C
    `;
    } catch (error) {
        result.innerHTML = "⚠️ Error al obtener datos.";
        console.error(error);
    }
});
