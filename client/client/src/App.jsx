import React, { useEffect, useState } from "react";

export default function App() {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [transactions, setTransactions] = useState([]);

  async function loadTransactions() {
    const res = await fetch("/api/transactions");
    const data = await res.json();
    setTransactions(data);
  }

  useEffect(() => {
    loadTransactions();
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    const parsed = Number(amount);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError("Amount must be a number greater than 0.");
      return;
    }
    if (!description.trim()) {
      setError("Description is required.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: parsed, description })
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to save transaction");
      }
      setAmount("");
      setDescription("");
      await loadTransactions();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container">
      <h1>Submit a Transaction</h1>
      <form className="form" onSubmit={onSubmit}>
        <div className="row">
          <label>Amount (number)</label>
          <input
            inputMode="decimal"
            placeholder="e.g. 12.50"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="row">
          <label>Description</label>
          <textarea
            rows={3}
            placeholder="e.g. Coffee at the café"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {error && <div className="error">{error}</div>}

        <button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Submit"}
        </button>
      </form>

      <div className="list">
        {transactions.map((t) => (
          <div className="item" key={t.id}>
            <div><strong>${t.amount.toFixed(2)}</strong> — {t.description}</div>
            <div className="muted">{new Date(t.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}