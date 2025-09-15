import HourlyWeatherItem from "./HourlyWeatherItem";

const HourlyWeatherList = ({ hourlyForecasts }) => {
  if (!hourlyForecasts || hourlyForecasts.length === 0) return null;

  // Cari min & max suhu buat skala chart
  const temps = hourlyForecasts.map(h => h.temp_c);
  const minTemp = Math.min(...temps);
  const maxTemp = Math.max(...temps);

  return (
    <ul className="weather-list">
      {hourlyForecasts.map((hourlyWeather, index) => {
        const prevTemp = index > 0 ? hourlyForecasts[index - 1].temp_c : null; 
        const nextTemp =
          index < hourlyForecasts.length - 1
            ? hourlyForecasts[index + 1].temp_c
            : null

        return (
          <HourlyWeatherItem
            key={hourlyWeather.time_epoch}
            hourlyWeather={hourlyWeather}
            minTemp={minTemp}
            maxTemp={maxTemp}
            prevTemp={prevTemp}
            nextTemp={nextTemp}
          />
        );
      })}
    </ul>
  );
};

export default HourlyWeatherList;