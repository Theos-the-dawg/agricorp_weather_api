const session = require('express-session');
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');
const users = require('../data/data.json');
const fs  = require('fs');
//const { where } = require('sequelize');
const validationResult = require('../utils/validations');

router.get('/register',(req,res)=>{
  res.render('register');
})

 router.post('/register', validationResult,  async (req,res)=>{

   //Find the last ID of my users and add one more for registering my user  
 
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

   fs.readFile('src\data\dummy_data.json', 'utf8', (err, data) => {
   if (err) {
     console.error('Error reading file:', err);
     return;
   }

   console.log('File content:', data);

    fs.writeFile('src\data\dummy_data.json',(person, JSON.stringify(person, null, 2), (err) => {
               if (err) console.error("Error writing file:", err);
               else console.log("File updated successfully!");
           }));
 });
     res.json({"message":"You have successfully created an instance of you new user"})
 });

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
   console.log(req.session.id);
   console.log(req.sessions)

 })

 router.get("/login", (req,res)=>{

   req.session.destroy()

 })
 module.exports = router;