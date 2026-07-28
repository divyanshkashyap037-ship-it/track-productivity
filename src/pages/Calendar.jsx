import { useState } from 'react'

export default function CalendarPage({ onBack }) {
  const today = new Date()
  const [month, setMonth] = useState(today.getMonth())
  const [year, setYear] = useState(today.getFullYear())

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const startDay = new Date(year, month, 1).getDay()
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

  const prev = () => { if (month === 0) { setMonth(11); setYear(y => y - 1) } else setMonth(m => m - 1) }
  const next = () => { if (month === 11) { setMonth(0); setYear(y => y + 1) } else setMonth(m => m + 1) }

  const days = []
  for (let i = 0; i < startDay; i++) days.push(null)
  for (let i = 1; i <= daysInMonth; i++) days.push(i)

  const isToday = (d) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear()

  return (
    <>
      <div className="feature-header">
        <button className="back-btn" onClick={onBack}><i className="ri-arrow-left-line"></i></button>
        <h2><i className="ri-calendar-2-line"></i> Calendar</h2>
      </div>
      <div className="feature-body">
        <div className="calendar-nav">
          <button className="btn btn-ghost btn-sm" onClick={prev}><i className="ri-arrow-left-s-line"></i></button>
          <span className="calendar-month-year">{months[month]} {year}</span>
          <button className="btn btn-ghost btn-sm" onClick={next}><i className="ri-arrow-right-s-line"></i></button>
        </div>
        <div className="calendar-weekdays">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="calendar-weekday">{d}</div>)}
        </div>
        <div className="calendar-grid">
          {days.map((d, i) => (
            <div key={i} className={`calendar-day ${d ? '' : 'empty'} ${isToday(d) ? 'today' : ''}`}>
              {d && <span>{d}</span>}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
