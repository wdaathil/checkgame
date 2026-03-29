const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
  title: String,
  amount: Number,
  category: String,
  description: String,
  date: Date,
  status: {
    type: String,
    default: 'pending'
  },
  employeeId: String
});

module.exports = mongoose.model('Expense', ExpenseSchema);