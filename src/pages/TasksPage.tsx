import { useState, useEffect } from 'react'
import { Task } from '../types'

interface TasksPageProps {
  tasks: Task[]
  setTasks: (tasks: Task[]) => void
}

type Filter = 'all' | 'pending' | 'completed'

export default function TasksPage({ tasks, setTasks }: TasksPageProps) {
  const [selected, setSelected] = useState<Task | null>(null)
  const [notes, setNotes] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [isAdding, setIsAdding] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newPriority, setNewPriority] = useState<Task['priority']>('medium')
  const [newCategory, setNewCategory] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!selected) return
    const timer = setTimeout(() => {
      setTasks(tasks.map(t => t.id === selected.id ? { ...t, notes } : t))
      setSaved(true)
      setTimeout(() => setSaved(false), 1500)
    }, 600)
    return () => clearTimeout(timer)
  }, [notes])

  const filtered = tasks.filter(t => {
    if (filter === 'pending') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const selectTask = (task: Task) => {
    setSelected(task)
    setNotes(task.notes)
  }

  const toggleTask = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, completed: !prev.completed } : null)
  }

  const deleteTask = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setTasks(tasks.filter(t => t.id !== id))
    if (selected?.id === id) setSelected(null)
  }

  const updatePriority = (priority: Task['priority']) => {
    if (!selected) return
    setTasks(tasks.map(t => t.id === selected.id ? { ...t, priority } : t))
    setSelected({ ...selected, priority })
  }

  const addTask = () => {
    if (!newTitle.trim()) return
    const task: Task = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      completed: false,
      notes: '',
      createdAt: new Date().toISOString(),
      priority: newPriority,
      category: newCategory.trim() || 'Γενικά',
    }
    setTasks([...tasks, task])
    setNewTitle('')
    setNewCategory('')
    setNewPriority('medium')
    setIsAdding(false)
  }

  return (
    <div className="tasks-page">
      <div className={`tasks-list-panel ${selected ? 'narrowed' : ''}`}>
        <div className="tasks-header">
          <h1>Εργασίες</h1>
          <button className="add-btn" onClick={() => setIsAdding(true)}>+ Νέα Εργασία</button>
        </div>

        <div className="filter-tabs">
          {(['all', 'pending', 'completed'] as Filter[]).map(f => (
            <button
              key={f}
              className={filter === f ? 'active' : ''}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? `Όλες (${tasks.length})` : f === 'pending' ? `Εκκρεμείς (${tasks.filter(t => !t.completed).length})` : `Ολοκληρωμένες (${tasks.filter(t => t.completed).length})`}
            </button>
          ))}
        </div>

        {isAdding && (
          <div className="add-task-form">
            <input
              autoFocus
              type="text"
              placeholder="Τίτλος εργασίας..."
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') addTask(); if (e.key === 'Escape') setIsAdding(false) }}
            />
            <div className="add-task-row">
              <select value={newPriority} onChange={e => setNewPriority(e.target.value as Task['priority'])}>
                <option value="high">Υψηλή</option>
                <option value="medium">Μέτρια</option>
                <option value="low">Χαμηλή</option>
              </select>
              <input
                type="text"
                placeholder="Κατηγορία"
                value={newCategory}
                onChange={e => setNewCategory(e.target.value)}
              />
              <button onClick={addTask}>Προσθήκη</button>
              <button className="cancel" onClick={() => setIsAdding(false)}>Ακύρωση</button>
            </div>
          </div>
        )}

        <div className="tasks-list">
          {filtered.map(task => (
            <div
              key={task.id}
              className={`task-item ${task.completed ? 'completed' : ''} ${selected?.id === task.id ? 'selected' : ''}`}
              onClick={() => selectTask(task)}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => {}}
                onClick={e => toggleTask(task.id, e)}
                className="task-checkbox"
              />
              <div className="task-info">
                <span className="task-title">{task.title}</span>
                <span className="task-category">{task.category}</span>
              </div>
              <span className={`priority-badge ${task.priority}`}>
                {task.priority === 'high' ? 'Υψηλή' : task.priority === 'medium' ? 'Μέτρια' : 'Χαμηλή'}
              </span>
              {task.notes && <span className="notes-indicator" title="Έχει σημειώσεις">📝</span>}
              <button className="delete-btn" onClick={e => deleteTask(task.id, e)}>×</button>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="empty-tasks">
              <p>Δεν υπάρχουν εργασίες</p>
            </div>
          )}
        </div>
      </div>

      {selected && (
        <div className="notes-panel">
          <div className="notes-panel-header">
            <div className="notes-title-row">
              <h2>{selected.title}</h2>
              <button className="close-btn" onClick={() => setSelected(null)}>×</button>
            </div>
            <div className="notes-meta">
              <span className={`priority-badge ${selected.priority}`}>
                {selected.priority === 'high' ? 'Υψηλή' : selected.priority === 'medium' ? 'Μέτρια' : 'Χαμηλή'} Προτεραιότητα
              </span>
              <span className="category-chip">{selected.category}</span>
            </div>
          </div>

          <div className="notes-status-row">
            <label className="status-label">
              <input
                type="checkbox"
                checked={selected.completed}
                onChange={e => {
                  const updated = { ...selected, completed: e.target.checked }
                  setSelected(updated)
                  setTasks(tasks.map(t => t.id === selected.id ? updated : t))
                }}
              />
              <span>{selected.completed ? 'Ολοκληρωμένη' : 'Εκκρεμής'}</span>
            </label>

            <div className="priority-select">
              <span>Προτεραιότητα:</span>
              {(['high', 'medium', 'low'] as Task['priority'][]).map(p => (
                <button
                  key={p}
                  className={`prio-btn ${p} ${selected.priority === p ? 'active' : ''}`}
                  onClick={() => updatePriority(p)}
                >
                  {p === 'high' ? 'Υψηλή' : p === 'medium' ? 'Μέτρια' : 'Χαμηλή'}
                </button>
              ))}
            </div>
          </div>

          <div className="notes-body">
            <div className="notes-label-row">
              <label className="notes-label">Σημειώσεις</label>
              {saved && <span className="saved-indicator">✓ Αποθηκεύτηκε</span>}
            </div>
            <textarea
              className="notes-textarea"
              placeholder="Γράψε αναλυτικές σημειώσεις για αυτή την εργασία...&#10;&#10;• Βήματα που χρειάζονται&#10;• Σχετικές πληροφορίες&#10;• Σημαντικές ημερομηνίες"
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>

          <div className="notes-footer">
            <span className="created-at">
              Δημιουργήθηκε: {new Date(selected.createdAt).toLocaleDateString('el-GR')}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
