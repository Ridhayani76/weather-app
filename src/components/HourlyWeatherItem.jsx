import { weatherCodes } from "../constants";

const HourlyWeatherItem = ({hourlyWeather, minTemp, maxTemp, prevTemp, nextTemp}) => {
  const temperature = Math.floor(hourlyWeather.temp_c);
  const time = hourlyWeather.time.split(" ")[1].substring(0, 5);
  const weatherIcon = Object.keys(weatherCodes).find(icon => weatherCodes[icon].includes(hourlyWeather.condition.code));

  // Skala tinggi dot (0-40 px)
  const scaleHeight = 40;
  const relativeY = ((temperature - minTemp) / (maxTemp - minTemp)) * scaleHeight; 

  // Warna sesuai suhu
  const getColor = (temp) => {
    if (temp <= 20) return "#4FC3F7"; // biru
    if (temp <= 28) return "#FFD54F"; // kuning
    return "#E57373" // merah
  };

  return (
    <li className="weather-item">
      {/* Chart wrapper */}
      <div className="dot-wrapper">
        
        {/* Titik Suhu */}
        <div
          className={`dot ${nextTemp !== null ? "with-line" : ""}`}
          style={{ 
            bottom: `${relativeY}px`,
            background: getColor(temperature),
            "--dot-color": getColor(temperature) //custom property untuk CSS
          }}
        >
          <span className="dot-temp">{temperature}°</span>
        </div>
      </div>

      <p className="time">{time}</p>
      <img src={`icons/${weatherIcon}.svg`} className="weather-icon" />
      <div className="description">{hourlyWeather.condition.text}</div>
    </li>
  );
};

export default HourlyWeatherItem;
