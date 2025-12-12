import React, { useEffect, useRef, useState } from 'react'

export default function ExpenseForm({ onAdd, onUpdate, editing, onCancelEdit }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Misc')
  const [date, setDate] = useState('')

  const nameRef = useRef(null)

  const reset = () => {
    setTitle('')
    setAmount('')
    setCategory('Misc')
    setDate('')
    if (nameRef.current) nameRef.current.focus()
  }

  useEffect(() => {
    if (editing) {
      setTitle(editing.title || '')
      setAmount(String(editing.amount ?? ''))
      setCategory(editing.category || 'Misc')
      setDate(editing.date || new Date().toISOString().slice(0, 10))
      if (nameRef.current) nameRef.current.focus()
    } else {
      reset()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editing])

  const submit = (e) => {
    e.preventDefault()
    if (!title || title.trim() === '' || !amount) return
    const payload = { title: title.trim(), amount: Number(amount), category, date: date || new Date().toISOString().slice(0, 10) }
    if (editing) {
      onUpdate(editing.id, payload)
    } else {
      onAdd(payload)
    }
    // reset form after action
    // for editing we let the parent clear editing state; still reset local form
    reset()
  }

  return (
    <form className="form" onSubmit={submit}>
      <h2>{editing ? 'Edit Expense' : 'Add Expense'}</h2>

      <label>Title</label>
      <input ref={nameRef} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Groceries" />

      <label>Amount</label>
      <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" type="number" step="0.01" />

      <label>Category</label>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Food</option>
        <option>Transport</option>
        <option>Housing</option>
        <option>Utilities</option>
        <option>Entertainment</option>
        <option>Misc</option>
      </select>

      <label>Date</label>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

      <div className="form-actions">
        <button type="submit" className="btn primary">{editing ? 'Save' : 'Add'}</button>
        {editing ? (
          <button type="button" className="btn" onClick={onCancelEdit}>Cancel</button>
        ) : (
          <button type="button" className="btn" onClick={reset}>Reset</button>
        )}
      </div>
    </form>
  )
}
