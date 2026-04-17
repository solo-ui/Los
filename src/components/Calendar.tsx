import { useState } from 'react'
import { Task } from '../types'

const DAYS = ['Κυρ', 'Δευ', 'Τρι', 'Τετ', 'Πεμ', 'Παρ', 'Σαβ']
const MONTHS = [
  'Ιανουάριος', 'Φεβρουάριος', 'Μάρτιος', 'Απρίλιος',
  'Μάιος', 'Ιούνιος', 'Ιούλιος', 'Αύγουστος',
  'Σεπτέμβριος', 'Οκτώβριος', 'Νοέμβριος', 'Δεκέμβριος',
]

interface CalendarProps {
  tasks: Task[]
}

export default function Calendar({ tasks }: CalendarProps) {
  const today = new Date()
  const [month, setMonth] = useState(today.getMonth())
  const [year, setYear] = useState(today.getFullYear())

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrev = new Date(year, month, 0).getDate()

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1) }
    else setMonth(m => m - 1)
  }

  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1) }
    else setMonth(m => m + 1)
  }

  const getTasksForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return tasks.filter(t => t.deadline === dateStr)
  }

  const cells: Array<{ day: number; type: 'prev' | 'current' | 'next' }> = []

  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: daysInPrev - i, type: 'prev' })
  }
  for (let i = 1; i <= daysInMonth; i++) {
    cells.push({ day: i, type: 'current' })
  }
  const remaining = 42 - cells.length
  for (let i = 1; i <= remaining; i++) {
    cells.push({ day: i, type: 'next' })
  }

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button className="cal-nav-btn" onClick={prevMonth}>‹</button>
        <h2 className="calendar-title">{MONTHS[month]} {year}</h2>
        <button className="cal-nav-btn" onClick={nextMonth}>›</button>
      </div>

      <div className="calendar-grid">
        {DAYS.map(d => (
          <div key={d} className="cal-day-header">{d}</div>
        ))}

        {cells.map((cell, idx) => {
          const isToday =
            cell.type === 'current' &&
            cell.day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()

          const dayTasks = cell.type === 'current' ? getTasksForDay(cell.day) : []

          return (
            <div
              key={idx}
              className={`cal-day ${cell.type !== 'current' ? 'other-month' : ''} ${isToday ? 'today' : ''}`}
            >
              <span className="day-num">{cell.day}</span>
              {dayTasks.slice(0, 2).map(t => (
                <div key={t.id} className={`day-task-chip ${t.completed ? 'done' : ''}`}>
                  {t.title}
                </div>
              ))}
              {dayTasks.length > 2 && (
                <div className="day-task-chip more">+{dayTasks.length - 2}</div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
