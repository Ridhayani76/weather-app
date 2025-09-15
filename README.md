# 🌤️ Weather App

A simple weather forecast web application built with **React + Vite**, using the [WeatherAPI](https://www.weatherapi.com/) to display current weather and hourly forecasts.

## ✨ Features

* 🔍 Search weather by city name
* 📍 Get weather using your current location (via Geolocation API)
* 🌡️ Display current temperature, description, and weather icon
* 🕒 Hourly forecast for the next 24 hours (scrollable list)
* ⚠️ Error handling with a fallback screen when city not found or API fails

## 🛠️ Tech Stack

* **React (Vite)** – Frontend framework
* **WeatherAPI** – Weather data provider
* **CSS** – Custom styling with responsive design
* **Google Fonts (Montserrat)** – Typography

## 📂 Project Structure

```
src/
 ├── components/
 │   ├── CurrentWeather.jsx     # Current weather display
 │   ├── HourlyWeatherItem.jsx  # Single hourly forecast item
 │   ├── NoResultsDiv.jsx       # Fallback UI when no results
 │   └── SearchSection.jsx      # Search bar + location button
 ├── constants.js               # Weather codes → icons mapping
 ├── App.jsx                    # Main app logic
 ├── index.css                  # Global styles
```

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/weather-app.git
cd weather-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root of the project:

```env
VITE_API_KEY=your_weatherapi_key_here
```

You can get a free API key from [WeatherAPI](https://www.weatherapi.com/).

### 4. Run the development server

```bash
npm run dev
```

App will be available at: `http://localhost:5173`


## 🔮 Future Improvements

* Add loading state while fetching data
* Better icon fallback if API returns unknown codes
* Save last searched city in localStorage

---

✍️ Built with ❤️ by Ridhayani

---
