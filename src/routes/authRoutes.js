const session = require('express-session');
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');
const users = require('../data/data.json');
const validationResult = require('../utils/validations.js');
const { where } = require('sequelize');

router.get('/register',(req,res)=>{
  res.render('register');
})

 router.post('/register', async (req,res)=>{
 
    const { username, email, password} = req.body;
    let existing_user = await User.findOne({where:{email:email}});
    
    const saltRounds = 10; 
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    if (existing_user){
      res.status(403).json({"Message":"Sorry that user email aleady exists"})
     return;
       }

    if(!existing_user)
     {
    const  person = new User({
       username:username,
       email:email,
       password:hashedPassword
     });

     await person.save();
    
   }
     res.json({"message":"You have successfully created an instance of you new user"})
 });

 router.get('/login',(req,res)=>{
   res.render('login');
 })

 router.post('/login',(req,res)=>{
  const username = req.body.username;
  const email = req.body.email;
  const password = req.body.password;
  const user = User.findOne({where:{"email":email}});

   if (!user){
  return res.json({"Message":"Username,Email and password cannot be empty"}).statusCode(403);
   }

   else if(user) {
   
   
  const userName = User.findOne({where:{"username":username}});
  const userEmail = User.findOne({where:{"email":email}});
  const userPassword = User.findOne({where:{"password":password}});

  if(email===userEmail && password===userPassword && username===userName){
  console.log(req.session.id);
   console.log(req.sessions);
   console.log(req.session.save);
   res.redirect('/home')
  };
}})


 router.get("/logout", (req,res)=>{
  
  if(req.session==false){
    res.json({"message":"No session was dectetd thus you cannot access this route"}).sendStatus(403)
  }
  else{

  }

  res.json({"message":"user logout"}).statusCode(200)

 })

 router.post("/logout",(req,res)=>{
  req.session.destroy();
 })
 module.exports = router;