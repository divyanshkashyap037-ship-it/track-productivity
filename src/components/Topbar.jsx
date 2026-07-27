import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useClock } from '../hooks/useClock'
import { fetchWeatherTop, wmoEmoji } from '../api/weather'

export default function Topbar() {
  const { date, time } = useClock()
  const [topWeather, setTopWeather] = useState(null)
  const goals = useSelector((s) => s.goals.items)
  const location = useSelector((s) => s.weather.location)
  const topFetched = useSelector((s) => s.weather.topFetched)

  useEffect(() => {
    if (topFetched) return
    const lat = location?.lat ?? 51.5
    const lon = location?.lon ?? -0.12
    fetchWeatherTop(lat, lon)
      .then((data) => setTopWeather(data))
      .catch(() => {})
  }, [location, topFetched])

  const done = goals.filter((g) => g.done).length

  return (
    <header className="topbar">
      <div className="topbar-left">
        <span className="topbar-date">{date}</span>
        <span className="topbar-time">{time}</span>
      </div>
      <div className="topbar-right">
        <div className="topbar-weather">
          {topWeather ? (
            <>
              <strong>{Math.round(topWeather.temperature_2m)}°</strong>
              <span>{wmoEmoji(topWeather.weathercode)}</span>
            </>
          ) : (
            <span style={{ fontSize: 12 }}>--°</span>
          )}
        </div>
        <div className="topbar-goals">
          Goals: <strong>{done}/{goals.length}</strong>
        </div>
      </div>
    </header>
  )
}
