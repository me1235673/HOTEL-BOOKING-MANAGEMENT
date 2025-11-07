const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(bodyParser.json());

// In-memory example data (replace with DB in production)
let bookings = [];

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/bookings', (req, res) => res.json(bookings));

app.post('/api/bookings', (req, res) => {
  const booking = req.body;
  if(!booking || !booking.guestName) return res.status(400).json({ error: 'invalid booking' });
  booking.id = Date.now();
  bookings.push(booking);
  res.status(201).json(booking);
});

app.listen(4000, () => console.log('Backend listening on port 4000'));
