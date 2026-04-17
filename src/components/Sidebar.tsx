import { View, Task } from '../types'

interface SidebarProps {
  activeView: View
  onNavigate: (view: View) => void
  tasks: Task[]
}

export default function Sidebar({ activeView, onNavigate, tasks }: SidebarProps) {
  const pendingTasks = tasks.filter(t => !t.completed).length

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">∞</span>
        <span className="logo-text">Life OS</span>
      </div>

      <nav className="sidebar-nav">
        <button
          className={`nav-item ${activeView === 'home' ? 'active' : ''}`}
          onClick={() => onNavigate('home')}
        >
          <span className="nav-icon">📅</span>
          <span>Αρχική</span>
        </button>
        <button
          className={`nav-item ${activeView === 'tasks' ? 'active' : ''}`}
          onClick={() => onNavigate('tasks')}
        >
          <span className="nav-icon">✓</span>
          <span>Εργασίες</span>
          {pendingTasks > 0 && <span className="badge">{pendingTasks}</span>}
        </button>
        <button
          className={`nav-item ${activeView === 'finance' ? 'active' : ''}`}
          onClick={() => onNavigate('finance')}
        >
          <span className="nav-icon">€</span>
          <span>Οικονομικά</span>
        </button>
      </nav>

      <div className="sidebar-footer">
        <p className="sidebar-quote">"Ο κόσμος ανήκει σε αυτούς που οργανώνονται"</p>
      </div>
    </aside>
  )
}
