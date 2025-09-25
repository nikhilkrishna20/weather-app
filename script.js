 let Base_url = "https://api.openweathermap.org/data/2.5/weather?q="

 let apiKey = "99901a8d2f0a6c7ad8418a68400298bb"

 const searchBox = document.querySelector(".search-bar input")
 const searchBtn = document.querySelector(".search-bar button")
 const weatherIcon = document.querySelector(".weather-icon img")

 
 async function checkWeather(city){
    const response = await fetch(Base_url+city+ `&appid=${apiKey}`)
    if(response.status === 404) {
          document.querySelector(".error").style.display = "block"
          document.querySelector(".weather").style.display = "none"
    }else{ 
        
        
        const data = await response.json()
    console.log(data);
    document.querySelector(".city").innerHTML = data.name
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp )+ "°C"
         document.querySelector(".humidity").innerHTML = data.main.humidity + "%"
            document.querySelector(".wind").innerHTML = data.wind.speed + "KM/H"

if(data.weather[0].main === "Clouds"){
    weatherIcon.src = "/images/clouds.png"
}else if(data.weather[0].main === "Clear"){
    weatherIcon.src = "/images/clear.png"

}else if(data.weather[0].main === "Drizzle"){
    weatherIcon.src = "/images/drizzle.png"

}
else if(data.weather[0].main === "Humidity"){
    weatherIcon.src = "/images/humidity.png"

}
else if(data.weather[0].main === "Mist"){
    weatherIcon.src = "/images/mist.png"

}
else if(data.weather[0].main === "Rain"){
    weatherIcon.src = "/images/rain.png"

}
else if(data.weather[0].main === "Snow"){
    weatherIcon.src = "/images/snow.png"

}else if(data.weather[0].main === "Wind"){
    weatherIcon.src = "/images/wind.png"

}


document.querySelector(".weather").style.display = "block"
       document.querySelector(".error").style.display = "none"






    }
   

 }


 searchBtn.addEventListener("click",(e)=>{
    e.preventDefault()
     checkWeather(searchBox.value)


 })
