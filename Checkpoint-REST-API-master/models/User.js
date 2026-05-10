// models/User.js
const mongoose = require('mongoose');

// Define the user schema
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
  },
  favoriteFoods: [String],
});

// Create the User model
const User = mongoose.model('User', UserSchema);

module.exports = User;
