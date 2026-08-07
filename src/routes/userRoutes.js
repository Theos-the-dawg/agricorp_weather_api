const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.get('/data', async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'username', 'email']
    });
    return res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return res.status(500).json({ error: 'Unable to fetch users' });
  }
});





module.exports = router;