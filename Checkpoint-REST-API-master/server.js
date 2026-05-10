// server.js
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();  // To use .env

const app = express();

// Middleware
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected...'))
  .catch((err) => console.log(err));

// Basic route
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// server.js
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const User = require('models/User'); // Import the User model


// Get all users
app.get('/users', async (req, res) => {
  try {
    const users = await User.find(); // Get all users from the database
    res.json(users);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Add a new user
app.post('/users', async (req, res) => {
  try {
    const { name, age, favoriteFoods } = req.body;
    const newUser = new User({ name, age, favoriteFoods });
    await newUser.save(); // Save the new user to the database
    res.status(201).json(newUser);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Edit a user by ID
app.put('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true } // Return the updated user
    );
    if (!user) return res.status(404).send('User not found');
    res.json(user);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Remove a user by ID
app.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndRemove(req.params.id);
    if (!user) return res.status(404).send('User not found');
    res.json({ message: 'User removed' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


