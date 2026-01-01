const city = document.getElementById('city-name');
const button1 = document.getElementById('btn1');
const button2 = document.getElementById('btn2');
const locationData = document.getElementById('location-data');
const tempData = document.getElementById('temp-data');
const timeData = document.getElementById('time-data');

async function getData(cityName) {
    const result = await fetch (`https://api.weatherapi.com/v1/current.json?key=c87b14d4f9154d24ba5124715253112&q=${cityName}&aqi=yes`);
    return result.json();
}

button1.addEventListener('click', async () => {
    const value = city.value;
    const data = await getData(value);
    locationData.innerText = `${data.location.name}, ${data.location.region} - ${data.location.country}`;
    tempData.innerText = `${data.current.temp_c};`
    timeData.innerText = `${data.location.localtime}`;
});