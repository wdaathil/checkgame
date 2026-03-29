const router = require('express').Router();
const Expense = require('../models/Expense');

// Create Expense
router.post('/create', async (req, res) => {
  const expense = new Expense(req.body);
  await expense.save();
  res.json(expense);
});

// Get All
router.get('/', async (req, res) => {
  const data = await Expense.find();
  res.json(data);
});

// Approve
router.put('/approve/:id', async (req, res) => {
  await Expense.findByIdAndUpdate(req.params.id, { status: 'approved' });
  res.send("Approved");
});

// Reject
router.put('/reject/:id', async (req, res) => {
  await Expense.findByIdAndUpdate(req.params.id, { status: 'rejected' });
  res.send("Rejected");
});

module.exports = router