import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import Aurora from './components/Aurora'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Toast from './components/Toast'
import ClickSpark from './components/ClickSpark'
import StickyNotesOverlay from './components/StickyNotesOverlay'
import Dashboard from './pages/Dashboard'
import TodoList from './pages/TodoList'
import Planner from './pages/Planner'
import Goals from './pages/Goals'
import Pomodoro from './pages/Pomodoro'
import Motivation from './pages/Motivation'
import Weather from './pages/Weather'
import Habits from './pages/Habits'
import Journal from './pages/Journal'
import Whiteboard from './pages/Whiteboard'
import CalendarPage from './pages/Calendar'
import Calculator from './pages/Calculator'
import './App.css'

const viewMap = {
  dashboard: Dashboard,
  todo: TodoList,
  planner: Planner,
  goals: Goals,
  pomodoro: Pomodoro,
  quote: Motivation,
  weather: Weather,
  habits: Habits,
  journal: Journal,
  whiteboard: Whiteboard,
  calendar: CalendarPage,
  calculator: Calculator,
}

export default function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const theme = useSelector((s) => s.theme.mode)

  useEffect(() => {
    document.documentElement.className = theme
  }, [theme])

  const PageComponent = viewMap[activeView] || Dashboard

  return (
    <div className="app-layout">
      <Aurora
        colorStops={theme === 'dark' ? ["#06B6D4", "#535bfe", "#5227FF"] : ["#a5b4fc", "#818cf8", "#c7d2fe"]}
        blend={0.5}
        amplitude={theme === 'dark' ? 1.0 : 0.6}
        speed={0.5}
      />
      <Sidebar
        activeView={activeView}
        onNavigate={setActiveView}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
      />
      <ClickSpark
        className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}
        sparkColor={theme === 'dark' ? '#818cf8' : '#535bfe'}
        sparkSize={8} sparkRadius={22} sparkCount={6} duration={400}
      >
        <Topbar />
        <div className="main-area">
          <PageComponent onBack={() => setActiveView('dashboard')} onNavigate={setActiveView} />
        </div>
      </ClickSpark>
      <StickyNotesOverlay />
      <Toast />
    </div>
  )
}
