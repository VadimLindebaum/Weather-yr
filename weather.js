// Tallinna koordinaadid
const url = "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=59.437&lon=24.7536";

// API nõuab User-Agent headerit
const headers = { "User-Agent": "IlmaHarjutus/1.0" };

async function getWeather() {
  const response = await fetch(url, { headers });
  const data = await response.json();

  const timeseries = data.properties.timeseries;

  // Prindime esimesed 5 kirjet
  for (let i = 0; i < 5; i++) {
    const entry = timeseries[i];
    const time = entry.time;
    const temp = entry.data.instant.details.air_temperature;
    console.log(`${time} ${temp}C`);
  }
}

getWeather();
