const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const User = require('../models/User');
//const { route } = require('./indexRoutes');
const isAuthenticated = require('../utils/IsLoggedIn');
const requestLogger = require('../server.js')
router.use(requestLogger);

router.get('/all_users',async (req,res)=>{
try {
  const users = await User.findAll();
  console.log(users);
  res.json(users)
}
catch(error){
  console.error(error)
}})



router.post('/register', async (req, res) => {

  const {firstName, lastName, email, password} = req.body;
  if (!firstName || !lastName|| !email || !password) {
    return res.status(400).json({ message: 'firstname, lastname, email, and password are required.' });
    }

    
    await sequelize.authenticate();
    await User.sync({ force: false, alter: false });

     const existingUser = await User.findOne({ where: { Email: email } });
      if (existingUser) {
        return res.status(409).json({ message: `A user with that ${email} already exists.` });
      }
      if(!existingUser){
        try{
          const last_id = await User.findOne({order: [['id', 'DESC']]});
        console.log(last_id.get(id))
    const person =  await User.create({
         //ID:last_id.dataValues.id + 1,// new_user_id,
          First_Name:firstName,
          Last_Name:lastName,
          Email:email,
          Password:password
          })

         res.json({"message":` This user has been saved${person}`}).sendStatus(201);
        } 
        catch(error){

          console.error(error);

        }
      }     
})

router.get('/get_data',isAuthenticated,(req,res)=>{
  const data = User.findAll();

  res.json(data).sendStatus(200)
  
  
})


router.get('/login', (req, res) => {
  res.render('login');
});

router.post('/login', (req, res) => {
  const { First_Name, Last_Name, Email, Password } = req.body;

  if (!First_Name || !Last_Name || !Email || !Password) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  return res.status(501).json({ message: 'Login is not implemented yet.' });
});

router.get('/logout', (req, res) => {
  res.render('logout');
});

//router.get()

module.exports = router;
