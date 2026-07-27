import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setLocation, resetTopFetched } from '../store/slices/weatherSlice'
import { showToast } from '../store/slices/toastSlice'
import { fetchWeatherFull, searchCity, reverseGeocode, wmoEmoji, wmoText, fmtCoords } from '../api/weather'

export default function WeatherPage({ onBack }) {
  const dispatch = useDispatch()
  const location = useSelector((s) => s.weather.location)
  const [query, setQuery] = useState(location?.city || 'London, UK')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)

  const loadWeather = async (lat, lon, city) => {
    setLoading(true)
    try {
      const data = await fetchWeatherFull(lat, lon)
      setWeather(data)
      dispatch(setLocation({ lat, lon, city }))
    } catch {
      setWeather(null)
    }
    setLoading(false)
  }

  useEffect(() => {
    const lat = location?.lat ?? 51.5
    const lon = location?.lon ?? -0.12
    const cityName = location?.city ?? 'London, UK'
    loadWeather(lat, lon, cityName)
  }, [])

  const handleSearch = async () => {
    if (!query.trim()) return
    setLoading(true)
    setWeather(null)
    try {
      const result = await searchCity(query.trim())
      if (!result) {
        setWeather(null)
        setLoading(false)
        return
      }
      const city = result.name + (result.country ? `, ${result.country}` : '')
      dispatch(resetTopFetched())
      await loadWeather(result.latitude, result.longitude, city)
      setQuery(city)
    } catch {
      setWeather(null)
      setLoading(false)
    }
  }

  const handleDetect = async () => {
    if (!navigator.geolocation) {
      dispatch(showToast('Geolocation not supported'))
      return
    }
    setLoading(true)
    setWeather(null)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords
        try {
          const data = await reverseGeocode(latitude, longitude)
          const city =
            data?.address?.city || data?.address?.town || data?.address?.village || data?.address?.county || 'Detected Location'
          const fullName = city + (data?.address?.country ? `, ${data.address.country}` : '')
          setQuery(fullName)
          dispatch(resetTopFetched())
          await loadWeather(latitude, longitude, fullName)
        } catch {
          const coordName = `${latitude.toFixed(2)}°${latitude >= 0 ? 'N' : 'S'}, ${longitude.toFixed(2)}°${longitude >= 0 ? 'E' : 'W'}`
          setQuery(coordName)
          dispatch(resetTopFetched())
          await loadWeather(latitude, longitude, coordName)
        }
      },
      () => {
        dispatch(showToast('Location access denied'))
        setLoading(false)
      }
    )
  }

  const daily = weather?.daily
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <>
      <div className="feature-header">
        <button className="back-btn" onClick={onBack}><i className="ri-arrow-left-line"></i></button>
        <h2>Weather</h2>
      </div>
      <div className="feature-body">
        <div className="weather-body">
          <div className="weather-search">
            <input
              type="text"
              className="input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search city..."
            />
            <button className="btn btn-primary" onClick={handleSearch}>
              <i className="ri-search-line"></i>
            </button>
            <button className="btn btn-secondary" onClick={handleDetect} title="Auto detect location">
              <i className="ri-gps-line"></i>
            </button>
          </div>

          <div id="weatherContent">
            {loading ? (
              <div className="flex items-center gap-2" style={{ justifyContent: 'center', padding: '40px 0', color: 'var(--text-secondary)', fontSize: 13 }}>
                <div className="spinner"></div> Loading weather...
              </div>
            ) : weather?.current ? (
              <>
                <div className="weather-main">
                  <span className="weather-icon">{wmoEmoji(weather.current.weathercode)}</span>
                  <div>
                    <div className="weather-temp">{Math.round(weather.current.temperature_2m)}&deg;</div>
                    <div className="weather-condition">{wmoText(weather.current.weathercode)}</div>
                  </div>
                </div>
                <div className="weather-location">
                  <i className="ri-map-pin-line"></i> {location?.city || 'London, UK'}
                </div>
                <div className="weather-coords">{fmtCoords(location?.lat ?? 51.5, location?.lon ?? -0.12)}</div>

                <div className="weather-details">
                  <div className="weather-detail">
                    <div className="detail-label">Humidity</div>
                    <div className="detail-value">{weather.current.relativehumidity_2m}%</div>
                  </div>
                  <div className="weather-detail">
                    <div className="detail-label">Wind</div>
                    <div className="detail-value">{Math.round(weather.current.windspeed_10m)} km/h</div>
                  </div>
                  <div className="weather-detail">
                    <div className="detail-label">Feels</div>
                    <div className="detail-value">{Math.round(weather.current.temperature_2m)}&deg;</div>
                  </div>
                </div>

                {daily?.time && (
                  <div className="forecast-grid">
                    {daily.time.slice(0, 5).map((t, i) => {
                      const day = new Date(t + 'T12:00:00').getDay()
                      return (
                        <div key={t} className="forecast-day">
                          <div className="day-name">{dayNames[day]}</div>
                          <div className="day-icon">{wmoEmoji(daily.weathercode[i])}</div>
                          <div className="day-temp">{Math.round(daily.temperature_2m_max[i])}&deg; {Math.round(daily.temperature_2m_min[i])}&deg;</div>
                        </div>
                      )
                    })}
                  </div>
                )}

                <div style={{ textAlign: 'center', marginTop: 16 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => loadWeather(location?.lat ?? 51.5, location?.lon ?? -0.12, location?.city ?? 'London, UK')}>
                    <i className="ri-refresh-line"></i> Refresh
                  </button>
                </div>
              </>
            ) : (
              <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px 0', fontSize: 13 }}>City not found</p>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
