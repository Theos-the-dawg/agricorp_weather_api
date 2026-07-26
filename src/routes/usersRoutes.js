const express = require('express');
const fs = require('fs');
const validator = require('../server.js');
const { route } = require('./indexRoutes.js');
const router = express.Router();
const User = require('../models/User');
const sequelize = require('sequelize');

router.post('/register', async (req,res)=>{

  //await sequelize.sync();
  
  const {username,email,password} = req.body;
  

  const person = await User.create({
    "username": username,
    "password":password,
    "email":email,
    "date_reg": Date.now()
  });

  person.save()


  return res.json(person);
})

router.get('/login',(req,res)=>{
  res.render('login');
})

router.post('/login',(req,res)=>{
   const username = req.body.username;
   const email = req.body.email;
   const password = req.body.password;

   var my_user = users.find(user=>
   user.username === username && user.email === email && user.password === password)

  if (!my_user){
   return res.json({"message":`${my_user} not found`})
  }

  req.session.user_id = id;
  req.session.username = username;


})

router.get("/logout", (req,res)=>{
res.render('logout')
})


module.exports = router;
