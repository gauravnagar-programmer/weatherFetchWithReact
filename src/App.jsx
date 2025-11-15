import { useState, useEffect, useMemo, use } from 'react'
import './App.css'

function App() {

  const currentDate = new Date();
  const [city, setCity] = useState('delhi');
  const [weather, setWeather] = useState(null);

  const months = [
    'january',
    'febrary',
    'march',
    'april',
    'may',
    'june',
    'july',
    'august',
    'september',
    'october',
    'november',
    'december'
  ];
  const Api_Key = 'b495c0ce540e665d28c39fe3836df3c9';

  const day = currentDate.getDate()
  const month = months[currentDate.getMonth()].toLocaleUpperCase()
  const year = currentDate.getFullYear()
  const currentDates = (`${month} ${day} , ${year}`)


  const getApiData = async () => {
    try {

      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Api_Key}`)
      const data = await response.json()
      if(!data.name) alert('city not found')
        else{
      console.log(data)
      setWeather(data)
      }

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getApiData()
  }, [])


  const handleInput = (e) => {
    setCity(e.target.value)
  }


  const handleDataFunc = (e) => {
    e.preventDefault()
    getApiData()

  }

  let temprature = (weather?.main?.temp);

  const getWeatherIconUrl = (main) => {
  switch (main) {
    case "Clouds":
      return "/cloud.png";

    case "Haze":
      return "/sun.png";

    case "Smoke":
      return "/smoke.png";

    case "Clear":
      return "/sun.png";

    case "Rain":
      return "/rain.png";

    default:
      return "/default.png";
  }
};



  return (
    <>
      <div className='bg-linear-to-r p-5 flex flex-col items-center rounded-md space-y-5 w-[300px] from-sky-500 from-50% to-indigo-400 to-90%'>

        {weather && (
          <>
          
          <div className='flex flex-col items-center'>

        <h2>{currentDates}</h2>
          <h1>{weather.name}</h1>
        </div>

        <img
         src={getWeatherIconUrl(weather?.weather?.[0]?.main)}
         className=' bg-transparent  w-[100px]'
         alt="" />

        <div className='flex flex-col items-center'>

          <p className='text-[30px] font-bold'>{(temprature - 273).toFixed(1)} C</p>
          <h2 className='font-semibold'>{weather.weather[0].main}</h2>
        </div>

          </>

        )}
        

        <form onSubmit={handleDataFunc} className='flex items-center mt-8 '>
          <input onChange={handleInput} type="text" className='bg-gray-300 rounded-bl-md p-2 border-none outline-none text-black' />
          <button className='rounded-br-md bg-gray-700 py-2 px-3' type='submit'>Get</button>
        </form>
      </div>
    </>
  )
}

export default App
