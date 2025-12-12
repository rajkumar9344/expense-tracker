import React from 'react'

export default function ExpenseItem({ expense, onRemove, onEdit, onRequestDelete }) {
  return (
    <li className="expense-item">
      <div className="col col-title" title={expense.title}>{expense.title}</div>
      <div className="col col-category">{expense.category}</div>
      <div className="col col-amount">${Number(expense.amount).toFixed(2)}</div>
      <div className="col col-date">{expense.date}</div>
      <div className="col col-actions">
        <div className="actions">
          <button className="btn small danger" onClick={onRequestDelete || onRemove}>Delete</button>
          <button className="btn small" onClick={onEdit}>Edit</button>
        </div>
      </div>
    </li>
  )
}
