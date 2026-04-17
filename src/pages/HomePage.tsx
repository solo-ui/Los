import Calendar from '../components/Calendar'
import { Task, Transaction, View } from '../types'

interface HomePageProps {
  tasks: Task[]
  transactions: Transaction[]
  onNavigate: (view: View) => void
}

export default function HomePage({ tasks, transactions, onNavigate }: HomePageProps) {
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const balance = totalIncome - totalExpenses
  const pending = tasks.filter(t => !t.completed)

  const today = new Date()
  const dateLabel = today.toLocaleDateString('el-GR', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <div className="home-page">
      <div className="page-header">
        <div>
          <h1>Αρχική</h1>
          <span className="date-badge">{dateLabel}</span>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card" onClick={() => onNavigate('tasks')} style={{ cursor: 'pointer' }}>
          <div className="stat-label">Εκκρεμείς Εργασίες</div>
          <div className="stat-value purple">{pending.length}</div>
        </div>
        <div className="stat-card" onClick={() => onNavigate('finance')} style={{ cursor: 'pointer' }}>
          <div className="stat-label">Έσοδα</div>
          <div className="stat-value green">€{totalIncome.toLocaleString('el-GR')}</div>
        </div>
        <div className="stat-card" onClick={() => onNavigate('finance')} style={{ cursor: 'pointer' }}>
          <div className="stat-label">Έξοδα</div>
          <div className="stat-value red">€{totalExpenses.toLocaleString('el-GR')}</div>
        </div>
        <div className="stat-card" onClick={() => onNavigate('finance')} style={{ cursor: 'pointer' }}>
          <div className="stat-label">Υπόλοιπο</div>
          <div className={`stat-value ${balance >= 0 ? 'green' : 'red'}`}>€{balance.toLocaleString('el-GR')}</div>
        </div>
      </div>

      <div className="home-main">
        <div className="calendar-section">
          <Calendar tasks={tasks} />
        </div>

        <div className="quick-tasks-card">
          <div className="quick-tasks-header">
            <h3>Εκκρεμείς Εργασίες</h3>
            <button className="view-all-btn" onClick={() => onNavigate('tasks')}>Όλες →</button>
          </div>
          <div className="quick-task-list">
            {pending.length === 0 && (
              <p className="empty-msg">Όλες ολοκληρώθηκαν! 🎉</p>
            )}
            {pending.slice(0, 8).map(task => (
              <div key={task.id} className="quick-task-item" onClick={() => onNavigate('tasks')}>
                <span className={`priority-dot ${task.priority}`} />
                <span className="quick-task-title">{task.title}</span>
                <span className="quick-task-cat">{task.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
