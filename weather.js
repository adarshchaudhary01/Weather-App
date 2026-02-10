document.getElementById('getWeatherBtn').addEventListener('click', function () {
    const city = document.getElementById('cityInput').value;
  
    if (!city) {
      document.getElementById('weatherInfo').innerHTML = '<p>Please enter a city name</p>';
      return;
    }
  
    // 1️⃣ Get latitude & longitude from city name
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`)
      .then(res => res.json())
      .then(locationData => {
        if (!locationData.results) {
          throw new Error('City not found');
        }
  
        const { latitude, longitude, name, country } = locationData.results[0];
  
        // 2️⃣ Fetch weather using lat & lon
        return fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        )
          .then(res => res.json())
          .then(weatherData => {
            const weather = weatherData.current_weather;
  
            const weatherInfo = `
              <h2>${name}, ${country}</h2>
              <p>Temperature: ${weather.temperature} °C</p>
              <p>Wind Speed: ${weather.windspeed} km/h</p>
              <p>Time: ${weather.time}</p>
            `;
  
            document.getElementById('weatherInfo').innerHTML = weatherInfo;
          });
      })
      .catch(error => {
        document.getElementById('weatherInfo').innerHTML =
          '<p>City not found or error fetching weather data.</p>';
        console.error(error);
      });
  });
  