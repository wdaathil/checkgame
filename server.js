const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/reimbursement');

app.use('/api/auth', require('./routes/auth'));
app.use('/api/expense', require('./routes/expense'));

app.listen(5000, () => console.log("Server running on 5000"));