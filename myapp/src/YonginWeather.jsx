/* eslint-disable react/prop-types */
function YonginWeather({ city, weather }) {
  return (
    <weather-card
      city={city}
      temp={weather.temp ?? ''}
      desc={weather.desc}
      icon={weather.icon}
      error={weather.error}
    ></weather-card>
  )
}

YonginWeather.displayName = '용인시 날씨'

export default YonginWeather
