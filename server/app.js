const express = require('express')
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


const transactions = []

// get list of transactions
app.get('/api/transactions', (req, res) => {
  res.json(transactions);
})

// POST create a transactions
app.post('/api/transactions', (req, res) => {
  const { amount, description } = req.body || {};
  const parsedAmount = Number(amount);

  // Validation
  if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
    return res.status(400).json({ error: ' Invalid amount must be > 0' });
  }

  if (typeof description !== 'string' || !description.trim()) {
    return res.status(400).json({ error: "Description is required" });
  }

  const tx = {
    id: Date.now().toString(),
    amount: parsedAmount,
    description: description,
    createdAt: new Date().toISOString(),
  }

  transactions.push(tx);
  return res.status(201).json(tx)
})


module.exports = { app, transactions }
