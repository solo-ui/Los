import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import HomePage from './pages/HomePage'
import TasksPage from './pages/TasksPage'
import FinancePage from './pages/FinancePage'
import { View, Task, Transaction } from './types'

const DEFAULT_TASKS: Task[] = [
  { id: '1', title: 'Παραγωγή Τελωνικά', completed: false, notes: '', createdAt: new Date().toISOString(), priority: 'high', category: 'Εργασία' },
  { id: '2', title: 'Αγγελία Βαφτίσια', completed: false, notes: '', createdAt: new Date().toISOString(), priority: 'medium', category: 'Εργασία' },
  { id: '3', title: 'Μαρία Μέτρα', completed: false, notes: '', createdAt: new Date().toISOString(), priority: 'medium', category: 'Πελάτες' },
  { id: '4', title: 'Τσακαρωνάτ', completed: false, notes: '', createdAt: new Date().toISOString(), priority: 'low', category: 'Εργασία' },
  { id: '5', title: 'Εορτάσεις Τηλεφώνιο', completed: false, notes: '', createdAt: new Date().toISOString(), priority: 'low', category: 'Επικοινωνία' },
  { id: '6', title: 'Σάτα Ανάντη', completed: false, notes: '', createdAt: new Date().toISOString(), priority: 'medium', category: 'Εργασία' },
  { id: '7', title: 'Web', completed: false, notes: '', createdAt: new Date().toISOString(), priority: 'high', category: 'Τεχνολογία' },
  { id: '8', title: 'Αιτήσεις', completed: false, notes: '', createdAt: new Date().toISOString(), priority: 'high', category: 'Διοίκηση' },
]

const DEFAULT_TRANSACTIONS: Transaction[] = [
  { id: '1', type: 'income', amount: 10000, description: 'RANA', date: '2026-04-01', category: 'Εισόδημα' },
  { id: '2', type: 'income', amount: 680, description: 'Έσοδα Απριλίου', date: '2026-04-14', category: 'Εισόδημα' },
  { id: '3', type: 'expense', amount: 152, description: 'Έξοδα', date: '2026-04-14', category: 'Γενικά' },
]

function App() {
  const [view, setView] = useState<View>('home')
  const [tasks, setTasks] = useState<Task[]>(() => {
    const stored = localStorage.getItem('los-tasks')
    return stored ? JSON.parse(stored) : DEFAULT_TASKS
  })
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const stored = localStorage.getItem('los-transactions')
    return stored ? JSON.parse(stored) : DEFAULT_TRANSACTIONS
  })

  useEffect(() => {
    localStorage.setItem('los-tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('los-transactions', JSON.stringify(transactions))
  }, [transactions])

  return (
    <div className="app">
      <Sidebar activeView={view} onNavigate={setView} tasks={tasks} />
      <main className="main-content">
        {view === 'home' && <HomePage tasks={tasks} transactions={transactions} onNavigate={setView} />}
        {view === 'tasks' && <TasksPage tasks={tasks} setTasks={setTasks} />}
        {view === 'finance' && <FinancePage transactions={transactions} setTransactions={setTransactions} />}
      </main>
    </div>
  )
}

export default App
