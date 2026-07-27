import { useState, useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setRunning, setPreset, setCustom, toggleCustomMode, pause, reset, next, complete } from '../store/slices/timerSlice'
import { showToast } from '../store/slices/toastSlice'

export default function Pomodoro({ onBack }) {
  const dispatch = useDispatch()
  const timer = useSelector((s) => s.timer)
  const [customMins, setCustomMins] = useState(Math.floor(timer.duration / 60))
  const timeRef = useRef(timer.time)
  const typeRef = useRef(timer.type)
  const runningRef = useRef(timer.running)

  useEffect(() => { timeRef.current = timer.time }, [timer.time])
  useEffect(() => { typeRef.current = timer.type }, [timer.type])
  useEffect(() => { runningRef.current = timer.running }, [timer.running])

  useEffect(() => {
    if (timer.running) {
      const id = setInterval(() => {
        timeRef.current--
        if (timeRef.current <= 0) {
          clearInterval(id)
          dispatch(complete())
          dispatch(showToast(`${typeRef.current} session complete!`))
        } else {
          dispatch({ type: 'timer/tick' })
        }
      }, 1000)
      return () => clearInterval(id)
    }
  }, [timer.running, dispatch])

  const total = timer.type === 'Work' ? timer.duration : 300
  const pct = total > 0 ? ((total - timer.time) / total) * 100 : 0
  const r = 95
  const circ = 2 * Math.PI * r
  const offset = circ * (1 - pct / 100)

  const presets = [
    { label: '10 min', value: 600 },
    { label: '15 min', value: 900 },
    { label: '25 min', value: 1200 },
  ]

  const handleSetPreset = (value) => {
    dispatch(setPreset(value))
    timeRef.current = value
  }

  const handleSetCustom = () => {
    const secs = Math.max(customMins, 1) * 60
    dispatch(setCustom(secs))
    timeRef.current = secs
  }

  return (
    <>
      <div className="feature-header">
        <button className="back-btn" onClick={onBack}><i className="ri-arrow-left-line"></i></button>
        <h2>Pomodoro Timer</h2>
      </div>
      <div className="feature-body">
        <div className="pomodoro-body">
          <div className="pomodoro-presets">
            {presets.map((p) => (
              <button
                key={p.value}
                className={`pom-preset-btn ${timer.type === 'Work' && timer.duration === p.value && !timer.customMode ? 'active' : ''}`}
                onClick={() => handleSetPreset(p.value)}
              >
                {p.label}
              </button>
            ))}
            <button
              className={`pom-preset-btn ${timer.customMode ? 'active' : ''}`}
              onClick={() => dispatch(toggleCustomMode())}
            >
              Custom
            </button>
          </div>

          <div className="pomodoro-ring">
            <svg width="220" height="220">
              <circle cx="110" cy="110" r={r} fill="none" stroke="var(--border)" strokeWidth="4" />
              <circle
                cx="110" cy="110" r={r}
                fill="none" stroke="var(--text-heading)" strokeWidth="4"
                strokeDasharray={circ} strokeDashoffset={offset}
                strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.5s' }}
              />
            </svg>
            <div className="pomodoro-center">
              <div className="pomodoro-label">{timer.type}</div>
              <div className="pomodoro-time">{fmtTime(timer.time)}</div>
            </div>
          </div>

          {timer.customMode && (
            <div className="pom-custom-input">
              <input
                type="number"
                className="input"
                min="1"
                max="599"
                value={customMins}
                onChange={(e) => setCustomMins(Number(e.target.value) || 1)}
                placeholder="Minutes"
                style={{ width: 100, textAlign: 'center' }}
              />
              <button className="btn btn-primary btn-sm" onClick={handleSetCustom}>
                Set
              </button>
            </div>
          )}

          <div className="pomodoro-controls">
            {!timer.running && timer.time > 0 && timer.time < total && (
              <>
                <button className="btn btn-primary" onClick={() => dispatch(setRunning(true))}>
                  <i className="ri-play-circle-line"></i> Resume
                </button>
                <button className="btn btn-ghost" onClick={() => { dispatch(reset()); timeRef.current = timer.duration }}>
                  <i className="ri-restart-line"></i> Reset
                </button>
              </>
            )}
            {!timer.running && timer.time >= total && (
              <button className="btn btn-primary" onClick={() => dispatch(setRunning(true))}>
                <i className="ri-play-circle-line"></i> Start
              </button>
            )}
            {timer.running && (
              <button className="btn btn-secondary" onClick={() => dispatch(pause())}
                style={{ background: '#f59e0b', color: 'white', borderColor: '#f59e0b' }}>
                <i className="ri-pause-circle-line"></i> Pause
              </button>
            )}
            {!timer.running && timer.time === 0 && (
              <button className="btn btn-primary" onClick={() => { dispatch(next()); timeRef.current = timer.type === 'Work' ? 300 : timer.duration }}>
                <i className="ri-skip-forward-line"></i>
                {timer.type === 'Work' ? ' Start Break' : ' Start Work'}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

function fmtTime(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
}
