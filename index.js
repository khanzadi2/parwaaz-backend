const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Simple health route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Example POST route for contact form
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  // In a real backend you'd validate & store/send email. Here we echo.
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email and message required' });
  }
  res.json({ status: 'received', name, email, message });
});

// Mount routers
app.use('/api/auth', require('./routes/auth'));
app.use('/api/accounts', require('./routes/accounts'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/dashboard', require('./routes/dashboard'));

app.listen(port, () => console.log(`Server listening on port ${port}`));