import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [transactions, setTransactions] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function loadTransactions() {
    const res = await fetch("/api/transactions");
    const data = await res.json();
    setTransactions(data);
  }
  useEffect(() => {
    loadTransactions()
  }, [])


  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    const parsed = Number(amount);
    try {
      setSubmitting(true);
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: parsed, description })
      })
      if (!res.ok) {
        const err = await res.json().catch(() => { })
        throw new Error(err.error || 'Fail to save')
      }
      setAmount("")
      setDescription("")
      await loadTransactions()
    } catch (error) {
      setError(error)
    } finally {
      setSubmitting(false)
    }
  }
  return (
    <div className='Container'>
      <h1>Submit a transaction</h1>
      <form className='form' onSubmit={onSubmit}>
        <div className='row'>
          <label>Amount {amount}</label>
          <input
            inputMode='decimal'
            placeholder='e.g 12.5'
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className='row'>
          <label>Description</label>
          <textarea
            rows={3}
            placeholder='type here'
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        {error && <div className='error'> {error}</div>}

        <button type="submit" disabled={submitting}>
          {submitting ? "Saving" : "Submit"}
        </button>
      </form>

      <div className='list'>
        {transactions.map((t) => (
          <div className='item' key={t.id}>
            <div>
              <strong>${t.amount.toFixed(2)}</strong> - {t.description}
              <small>{new Date(t.createdAt).toLocaleString()}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
