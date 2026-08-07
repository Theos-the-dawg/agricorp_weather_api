// const session = require('express-session');
// const express = require('express');
// const router = express.Router();
// const User = require('../models/User');
// const users = require('../data/users.json');
// const fs  = require('fs');


// router.get('/register',(req,res)=>{
//   res.render('register');
// })

// // router.post('/register', async (req,res)=>{

// //   //Find the last ID of my users and add one more for registering my user  
// //     const unique_id = crypto.randomUUID();
// //     const last_user_id = users.at(-1).id +1;
// //     const id = last_user_id;

// //     var person = { username, email, password} = req.body;
   
// //    let existing_user = User.findOne({email:email});
   

// //       if (existing_user){
// //      res.status(403).json({"Message":"Sorry that user email aleady exists"})
// //     return;
// //       }

// //    if(!existing_user)
// //     {
// //       person = new User({
// //       unique_id:unique_id,
// //       id:id,
// //       username:username,
// //       email:email,
// //       password:password
// //     });
// //     await person.save();
// //   }
// //   fs.readFile('./data/dummyData.json', 'utf8', (err, data) => {
// //   if (err) {
// //     console.error('Error reading file:', err);
// //     return;
// //   }
// //   console.log('File content:', data);

// //    fs.writeFile('./data/dummyData.json', JSON.stringify(person, null, 2), (err) => {
// //               if (err) console.error("Error writing file:", err);
// //               else console.log("File updated successfully!");
// //           });
// // });
// //     res.json({"message":"You have successfully created an instance of you new user"})
   
  

// // });

// // router.get('/login',(req,res)=>{
// //   res.render('login');
// // })

// // router.post('/login',(req,res)=>{
// //    const username = req.body.username;
// //    const email = req.body.email;
// //    const password = req.body.password;

// //    var my_user = users.find(user=>
// //    user.username===username && user.email === email && user.password === password)

// //   if (!my_user){
// //    return res.json({"message":`${my_user} not found`})
// //   }

// //   req.session.user_id = id;
// //   req.session.username = username;


// // })

// // router.get("/login", (req,res)=>{

// //   req.session.destroy()

// // })
// // module.exports = router;