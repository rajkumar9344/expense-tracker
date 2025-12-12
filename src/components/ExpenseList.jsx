import React, { useMemo } from 'react'
import ExpenseItem from './ExpenseItem'

export default function ExpenseList({ expenses = [], onRemove, onEdit, onRequestDelete }) {
  const sorted = useMemo(() => {
    return [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [expenses])

  return (
    <div className="list">
      <h2>Expenses</h2>
      <div className="list-headers">
        <div className="col col-title">Title</div>
        <div className="col col-category">Category</div>
        <div className="col col-amount">Amount</div>
        <div className="col col-date">Date</div>
        <div className="col col-actions">Actions</div>
      </div>
      {sorted.length === 0 && <div className="empty">No expenses to show</div>}
      <ul>
        {sorted.map((e) => (
          <ExpenseItem
            key={e.id}
            expense={e}
            onRemove={() => onRemove(e.id)}
            onEdit={() => onEdit(e)}
            onRequestDelete={() => onRequestDelete && onRequestDelete(e)}
          />
        ))}
      </ul>
    </div>
  )
}
