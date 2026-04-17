import { useState } from 'react'
import { Transaction } from '../types'

interface FinancePageProps {
  transactions: Transaction[]
  setTransactions: (t: Transaction[]) => void
}

export default function FinancePage({ transactions, setTransactions }: FinancePageProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [form, setForm] = useState({
    type: 'income' as Transaction['type'],
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    category: '',
  })

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const balance = totalIncome - totalExpenses

  const addTransaction = () => {
    if (!form.amount || !form.description) return
    const tx: Transaction = {
      id: Date.now().toString(),
      type: form.type,
      amount: parseFloat(form.amount),
      description: form.description,
      date: form.date,
      category: form.category || (form.type === 'income' ? 'Εισόδημα' : 'Έξοδα'),
    }
    setTransactions([...transactions, tx])
    setForm({ type: 'income', amount: '', description: '', date: new Date().toISOString().split('T')[0], category: '' })
    setIsAdding(false)
  }

  const sorted = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <div className="finance-page">
      <div className="page-header">
        <h1>Οικονομικά</h1>
        <button className="add-btn" onClick={() => setIsAdding(v => !v)}>+ Νέα Συναλλαγή</button>
      </div>

      <div className="finance-summary">
        <div className="fin-card income-card">
          <div className="fin-label">Έσοδα</div>
          <div className="fin-amount green">€{totalIncome.toLocaleString('el-GR')}</div>
        </div>
        <div className="fin-card expense-card">
          <div className="fin-label">Έξοδα</div>
          <div className="fin-amount red">€{totalExpenses.toLocaleString('el-GR')}</div>
        </div>
        <div className="fin-card balance-card">
          <div className="fin-label">Υπόλοιπο (Έσοδα - Έξοδα)</div>
          <div className={`fin-amount ${balance >= 0 ? 'purple' : 'red'}`}>€{balance.toLocaleString('el-GR')}</div>
        </div>
      </div>

      {isAdding && (
        <div className="add-tx-form card">
          <h3>Νέα Συναλλαγή</h3>
          <div className="form-row">
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value as Transaction['type'] })}>
              <option value="income">Έσοδο</option>
              <option value="expense">Έξοδο</option>
            </select>
            <input
              type="number"
              placeholder="Ποσό (€)"
              value={form.amount}
              onChange={e => setForm({ ...form, amount: e.target.value })}
            />
          </div>
          <div className="form-row">
            <input
              type="text"
              placeholder="Περιγραφή"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
            />
            <input
              type="text"
              placeholder="Κατηγορία"
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
            />
          </div>
          <div className="form-row">
            <input
              type="date"
              value={form.date}
              onChange={e => setForm({ ...form, date: e.target.value })}
            />
          </div>
          <div className="form-actions">
            <button className="add-btn" onClick={addTransaction}>Αποθήκευση</button>
            <button className="cancel-btn" onClick={() => setIsAdding(false)}>Ακύρωση</button>
          </div>
        </div>
      )}

      <div className="tx-list card">
        <h3>Συναλλαγές</h3>
        {sorted.length === 0 && <p className="empty-msg">Δεν υπάρχουν συναλλαγές</p>}
        {sorted.map(tx => (
          <div key={tx.id} className={`tx-item ${tx.type}`}>
            <div className="tx-type-badge">{tx.type === 'income' ? 'ΕΣΟΔΟ' : 'ΕΞΟΔΟ'}</div>
            <div className="tx-date">{new Date(tx.date).toLocaleDateString('el-GR')}</div>
            <div className="tx-info">
              <span className="tx-desc">{tx.description}</span>
              <span className="tx-cat">{tx.category}</span>
            </div>
            <div className={`tx-amount ${tx.type}`}>
              {tx.type === 'income' ? '+' : '-'}€{tx.amount.toLocaleString('el-GR')}
            </div>
            <button
              className="delete-btn"
              onClick={() => setTransactions(transactions.filter(t => t.id !== tx.id))}
            >×</button>
          </div>
        ))}
      </div>
    </div>
  )
}
