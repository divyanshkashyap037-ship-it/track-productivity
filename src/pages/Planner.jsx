import { useSelector, useDispatch } from 'react-redux'
import { setPlan, clearPlan } from '../store/slices/plannerSlice'

export default function Planner({ onBack }) {
  const dispatch = useDispatch()
  const plans = useSelector((s) => s.planner.plans)
  const currentHour = new Date().getHours()
  const hours = Array.from({ length: 15 }, (_, i) => i + 6)
  const fmtHour = (h) =>
    h === 0 ? '12 AM' : h < 12 ? `${h} AM` : h === 12 ? '12 PM' : `${h - 12} PM`

  return (
    <>
      <div className="feature-header">
        <button className="back-btn" onClick={onBack}><i className="ri-arrow-left-line"></i></button>
        <h2>Daily Planner</h2>
      </div>
      <div className="feature-body">
        <div className="planner-list">
          {hours.map((h) => (
            <div
              key={h}
              className={`planner-row ${h === currentHour ? 'current' : h < currentHour ? 'past' : ''}`}
            >
              <span className="planner-time">{fmtHour(h)}</span>
              <input
                type="text"
                className="planner-input"
                value={plans[h] || ''}
                placeholder={`Plan for ${fmtHour(h)}...`}
                onChange={(e) => dispatch(setPlan({ hour: h, text: e.target.value }))}
              />
              {plans[h] && (
                <button className="planner-clear" onClick={() => dispatch(clearPlan(h))}>
                  <i className="ri-close-line"></i>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
