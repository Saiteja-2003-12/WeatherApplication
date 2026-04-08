// weather application
let searchIconContainer=document.getElementById("search_icon_container");
searchIconContainer.addEventListener("click",async ()=>{
    let searchCityInputBox=document.getElementById("search_city_inputbox");
    let searchCityName=searchCityInputBox.value;
    let weatherAPIURL=`https://api.openweathermap.org/data/2.5/weather?q=${searchCityName}&appid=46b4aedd0176e6ab5b289442a68d32f1`;
    let weatherAPIResponse=await fetch(weatherAPIURL);
    let weatherReport=await weatherAPIResponse.json();
    let weatherID=weatherReport.weather[0].id;
    let weatherImageContainer=document.getElementById("weather_image_container");
    
    // document object model manipulation
    document.getElementById("city_name").textContent=weatherReport.name;
    document.getElementById("weather_description").textContent=weatherReport.weather[0].description;
    document.getElementById("temperature_value").textContent=parseInt(weatherReport.main.temp-273.15);
    document.getElementById("degree_celcius_container").style.display="inline";
    document.getElementById("humidity_value").textContent=`${weatherReport.main.humidity}%`;
    document.getElementById("wind_speed_value").textContent=`${weatherReport.wind.speed}km/hr`;
    if(weatherID>=200 && weatherID<=232){
        weatherImageContainer.innerHTML=`<img style="width:150px;" src="../../../assets/images/WeatherThunderstromy.png">`;
    }
    else if(weatherID>=300 && weatherID<=321){
        weatherImageContainer.innerHTML=`<img style="width:150px;" src="../../../assets/images/WeatherDrizzly.png">`;
    }
    else if(weatherID>=500 && weatherID<=531){
        weatherImageContainer.innerHTML=`<img style="width:150px;" src="../../../assets/images/WeatherRainy.png">`;
    }
    else if(weatherID>=600 && weatherID<=622){
        weatherImageContainer.innerHTML=`<img style="width:150px;" src="../../../assets/images/WeatherSnowy.png">`;
    }
    else if(weatherID>=701 && weatherID<=781){
        weatherImageContainer.innerHTML=`<img style="width:150px;" src="../../../assets/images/WeatherAtmosphere.png">`;
    }
    else if(weatherID==800){
        weatherImageContainer.innerHTML=`<img style="width:150px;" src="../../../assets/images/WeatherSunny.png">`;
    }
    else if(weatherID>=801 && weatherID<=804){
        weatherImageContainer.innerHTML=`<img style="width:150px;" src="../../../assets/images/WeatherCloudy.png">`;
    }
    searchCityInputBox.value="";
});