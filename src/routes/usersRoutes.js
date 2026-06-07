const express = require('express');
const fs = require('fs');
const validator = require('../server.js')
const router = express.Router();

router.get('/login',(req,res)=>{
  res.render('login');
})

router.post('/login',(req,res)=>{
   const username = req.body.username;
   const email = req.body.email;
   const password = req.body.password;

   var my_user = users.find(user=>
   user.username===username && user.email === email && user.password === password)

  if (!my_user){
   return res.json({"message":`${my_user} not found`})
  }

  req.session.user_id = id;
  req.session.username = username;


})

router.get("/login", (req,res)=>{

  req.session.destroy()

})


module.exports = router;