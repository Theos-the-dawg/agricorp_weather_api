const express = require('express');
const fs = require('fs');
const { getUsers, createUser, makeuser } = require('../controllers/userControllers');

const router = express.Router();
const filepath = require('../data/dummyData.json');

router.get('/get_users', getUsers);
router.post('/createUser',createUser);
router.post('/makeuser',makeuser);

router.post('/createuser',(req,res)=>{
    var data = req.body;
    // Convert object to string
const jsonString = JSON.stringify(data, null, 2);

// Write to file
fs.writeFile(filepath, jsonString, (err) => {
  if (err) {
    console.error('Error writing file:', err);
  } else {
    console.log('Successfully wrote to data.json');
  }
});
})

module.exports = router;