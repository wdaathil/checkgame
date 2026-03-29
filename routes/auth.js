const router = require('express').Router();
const User = require('../models/user');

// Register
router.post('/register', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ message: "User Registered" });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    
    if (!user) return res.status(404).json("User not found");
    
    if (user.password !== req.body.password) {
      return res.status(400).json("Wrong password");
    }
    
    res.json({
      message: "Login success",
      user
    });
    
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;