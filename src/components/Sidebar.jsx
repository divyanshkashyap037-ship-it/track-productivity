import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from '../store/slices/themeSlice'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'ri-dashboard-line' },
  { id: 'todo', label: 'Todo List', icon: 'ri-checkbox-line' },
  { id: 'habits', label: 'Habit Tracker', icon: 'ri-checkbox-multiple-line' },
  { id: 'planner', label: 'Daily Planner', icon: 'ri-calendar-line' },
  { id: 'goals', label: 'Daily Goals', icon: 'ri-target-line' },
  { id: 'pomodoro', label: 'Pomodoro', icon: 'ri-timer-2-line' },
  { id: 'quote', label: 'Motivation', icon: 'ri-quill-pen-line' },
  { id: 'weather', label: 'Weather', icon: 'ri-cloud-line' },
  { id: 'journal', label: 'Journal', icon: 'ri-book-open-line' },
  { id: 'whiteboard', label: 'Whiteboard', icon: 'ri-paint-brush-line' },
  { id: 'calendar', label: 'Calendar', icon: 'ri-calendar-2-line' },
  { id: 'calculator', label: 'Calculator', icon: 'ri-calculator-line' },
]

export default function Sidebar({ activeView, onNavigate, collapsed, onToggleCollapse }) {
  const dispatch = useDispatch()
  const theme = useSelector((s) => s.theme.mode)

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <button className="sidebar-toggle" onClick={onToggleCollapse}>
          <i className={collapsed ? 'ri-menu-fold-line' : 'ri-menu-unfold-line'}></i>
        </button>
        {!collapsed && <span className="sidebar-logo">ProdDash</span>}
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={activeView === item.id ? 'active' : ''}
            onClick={() => onNavigate(item.id)}
            title={collapsed ? item.label : undefined}
          >
            <i className={item.icon}></i>
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <button className="btn-sidebar" onClick={() => dispatch(toggleTheme())} title={collapsed ? (theme === 'dark' ? 'Light Mode' : 'Dark Mode') : undefined}>
          <i className={theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line'}></i>
          {!collapsed && <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>
      </div>
    </aside>
  )
}
