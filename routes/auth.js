const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

// --------------------- Register Route ---------------------
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  console.log(req.body)
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ token });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// --------------------- Login Route ---------------------
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    return res.json({ token, userId: user._id });
  } catch (err) {
    return res.status(500).send('Server error');
  }
});

// --------------------- Logout Route ---------------------
router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.log(err);
      return res.status(500).send("Something went wrong logging out.");
    }
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
});


// --------------------- CONTRACT FORM ROUTE ---------------------
router.post('/contract', (req, res) => {
  const { fullname, product, order, phone, payment, delivery } = req.body;

  if (!fullname || !product || !order || !phone || !payment || !delivery) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  console.log("✅ New Contract Submission:");
  console.log({ fullname, product, order, phone, payment, delivery });

  // TODO: Add DB saving logic here if needed

  return res.status(200).json({ message: 'Contract submitted successfully!' });
});

module.exports = router;
