const test = require("node:test")
const assert = require("node:assert")
const request = require('supertest');

const { app, transactions } = require('./app')

test("POST saves and get returns transaction", async () => {
  transactions.length = 0 // reset store

  const createRes = await request(app)
    .post('/api/transactions')
    .send({ amount: 12.5, description: 'Coffee' })
    .expect(201);

  assert.equal(createRes.body.description, "Coffee")
  assert.equal(createRes.body.amount, 12.5)

  const listRes = await request(app).get('/api/transactions').expect(200);
  assert.equal(Array.isArray(listRes.body), true)
  assert.equal(listRes.body.length, 1)
  assert.equal(listRes.body[0].description, 'Coffee');
})

test("POST validates input", async () => {
  await request(app)
    .post('/api/transactions')
    .send({ amount: -1, description: 'Invalid' })
    .expect(400)

  await request(app)
    .post('/api/transactions')
    .send({ amount: 10 })
    .expect(400)
})