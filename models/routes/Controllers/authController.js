const User = require("../models/User");

// fake DB
const users = [];

// REGISTER
const register = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email & password required" });
  }

  const user = new User({
    id: users.length + 1,
    email,
    password,
  });

  users.push(user);

  console.log("USER CREATED:", user);

  res.status(201).json(user);
};

module.exports = { register };