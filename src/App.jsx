import React, { useCallback, useEffect, useMemo, useState } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import Toast from './components/Toast'
import ConfirmModal from './components/ConfirmModal'

const API = 'http://localhost:4001/expenses'

export default function App() {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)
  const [toast, setToast] = useState(null)
  const [deleteCandidate, setDeleteCandidate] = useState(null)
  const startEdit = useCallback((expenses) => setEditing(expenses), [])
  const cancelEdit = useCallback(() => setEditing(null), [])


  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch(API)
      .then((r) => {
        if (!r.ok) throw new Error('API error')
        return r.json()
      })
      .then((data) => {
        if (mounted) setExpenses(data)
      })
      .catch(() => {
        // fallback: use some local sample data if the mock API isn't running
        if (mounted) {
          setError('Could not reach mock API — running with sample data')
          setExpenses([
            { id: 1, title: 'Rent', amount: 1200, category: 'Housing', date: '2025-12-01' },
            { id: 2, title: 'Coffee', amount: 4.5, category: 'Food', date: '2025-12-03' }
          ])
        }
      })
      .finally(() => mounted && setLoading(false))

    return () => (mounted = false)
  }, [])

  const addExpense = useCallback(async (expense) => {
    // optimistic local update with temporary id so we can replace it later
    const tempId = Date.now()
    setExpenses((prev) => [{ ...expense, id: tempId }, ...prev])

    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense)
      })
      if (!res.ok) throw new Error('Failed to save to API')
      const created = await res.json()
      // replace optimistic temp id with server-provided id
      setExpenses((prev) => prev.map((e) => (e.id === tempId ? created : e)))
      setToast({ type: 'success', text: 'Saved to server' })
      setTimeout(() => setToast(null), 3000)
    } catch (e) {
      // keep optimistic local change but notify user (error state)
      setError('Saved locally — mock API unavailable')
      setToast({ type: 'warning', text: 'Saved locally — mock API unavailable' })
      // clear the message after a short time
      setTimeout(() => setError(null), 4000)
      setTimeout(() => setToast(null), 4000)
    }
  }, [])

  const updateExpense = useCallback(async (id, updates) => {
    // optimistic local update
    setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)))

    try {
      const res = await fetch(`${API}/${id}`, {
        method: 'PATCH', // partial update is usually safer with json-server
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      })
      if (!res.ok) throw new Error('API update failed')
      const server = await res.json()
      // replace with server response in case API returns canonical data
      setExpenses((prev) => prev.map((e) => (e.id === id ? server : e)))
      setToast({ type: 'success', text: 'Update saved' })
      setTimeout(() => setToast(null), 3000)
    } catch (err) {
      // Distinguish network errors from API errors
      if (err && err.name === 'TypeError') {
        setError('Mock API unreachable — change applied locally')
      } else {
        setError('Update failed — change applied locally')
      }
      // clear error after 4s
      setTimeout(() => setError(null), 4000)
      // clear any toast after 4s as well
      setTimeout(() => setToast(null), 4000)
    } finally {
      setEditing(null) // exit edit mode
    }
  }, [])

  const removeExpense = useCallback(async (id) => {
    // optimistic local deletion
    setExpenses((prev) => prev.filter((e) => e.id !== id))
    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('API delete failed')
      setToast({ type: 'success', text: 'Deleted' })
      setTimeout(() => setToast(null), 3000)
    } catch (err) {
      setError('Unable to delete on API (local change applied)')
      setToast({ type: 'error', text: 'Delete failed on server (local change applied)' })
      setTimeout(() => setToast(null), 4000)
    }
  }, [])

  function requestDelete(expense) {
    setDeleteCandidate(expense)
  }

  function cancelDelete() {
    setDeleteCandidate(null)
  }

  async function confirmDelete() {
    if (!deleteCandidate) return
    const id = deleteCandidate.id
    // close modal immediately for snappy UI
    setDeleteCandidate(null)
    await removeExpense(id)
  }

  const total = useMemo(() => {
    return expenses.reduce((s, e) => s + Number(e.amount || 0), 0)
  }, [expenses])

  const byCategory = useMemo(() => {
    return expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + Number(e.amount || 0)
      return acc
    }, {})
  }, [expenses])

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Expense Tracker</h1>
        <div className="total">Total: ${total.toFixed(2)}</div>
      </header>

      {toast && <Toast toast={toast} />}

      <main className="container">
        <section className="left">
          <ExpenseForm onAdd={addExpense} onUpdate={updateExpense} editing={editing} onCancelEdit={cancelEdit} />
        </section>

        <section className="right">
          {loading ? (
            <div className="loading">Loading...</div>
          ) : (
            <ExpenseList expenses={expenses} onRemove={removeExpense} onEdit={startEdit} onRequestDelete={requestDelete} />
          )}
          {error && <div className="notice">{error}</div>}

          <ConfirmModal
            open={!!deleteCandidate}
            title="Delete expense"
            message={deleteCandidate ? `Delete "${deleteCandidate.title}"? This cannot be undone.` : ''}
            onCancel={cancelDelete}
            onConfirm={confirmDelete}
          />

          <div className="category-breakdown">
            <h3>By Category</h3>
            {Object.keys(byCategory).length === 0 ? (
              <div className="no-data">No data</div>
            ) : (
              <div className="category-cards">
                {Object.entries(byCategory).map(([cat, amt]) => (
                  <div className="category-card" key={cat}>
                    <div className="cat-name">{cat}</div>
                    <div className="cat-amt">${amt.toFixed(2)}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="app-footer">Built with React hooks • Mock API via `json-server`</footer>
    </div>
  )
}
