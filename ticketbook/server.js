const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// 🔗 Connect to MongoDB Atlas
mongoose.connect('mongodb+srv://muthukumari:muthukumari@cluster0.uro5dab.mongodb.net/employees?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

// 🎟️ Schema
const SeatSchema = new mongoose.Schema({
  number: Number
});
const Seat = mongoose.model('Seat', SeatSchema);

// 🧾 Routes
app.get('/booked', async (req, res) => {
  const booked = await Seat.find();
  res.json(booked);
});

app.post('/book', async (req, res) => {
  const seats = req.body.seats;
  await Seat.insertMany(seats.map(s => ({ number: s.number })));
  res.json({ message: 'Seats booked' });
});

// 🚀 Start Server
app.listen(3001, () => console.log('Server running on port 3001'));
