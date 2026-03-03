// Basic Express server setup for backend
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());


// In-memory user store (replace with DB in production)
let users = [];
let userIdCounter = 1;

// Home route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// User registration endpoint
app.post('/api/register', (req, res) => {
  const { fullName, email, rfid } = req.body;
  if (!fullName || !email || !rfid) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  // Check for duplicate email or RFID
  if (users.some(u => u.email === email || u.rfid === rfid)) {
    return res.status(400).json({ error: 'User with this email or RFID already exists.' });
  }
  const newUser = {
    id: userIdCounter++,
    name: fullName,
    email,
    rfid,
    date: new Date().toLocaleString(),
    status: 'Active'
  };
  users.push(newUser);
  res.json({ message: 'User registered successfully', user: newUser });
});

// User login endpoint
app.post('/api/login', (req, res) => {
  const { email, rfid } = req.body;
  const user = users.find(u => u.email === email && u.rfid === rfid);
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or RFID.' });
  }
  res.json({ message: 'Login successful', user });
});

// Admin: Get all users
app.get('/api/admin/users', (req, res) => {
  res.json(users);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
