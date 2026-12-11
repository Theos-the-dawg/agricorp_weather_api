const express = require('express');
const router = express.Router();
const User = require('../models/User');
const session =require('express-session');
const isAuthenticated = require('../utils/IsLoggedIn');




router.get('/dashboard',isAuthenticated,async(req,res)=>{
  console.log(req.session.user)

  res.json({data:"dashboard page"})

})
router.get('/cart', isAuthenticated ,async(req,res)=>{
let cart = req.session.cart || []



})

router.get('/data', async (req, res) => {

    const ip = req.ip;
    console.log(ip.header)
    


});

// router.post('/register', async (req, res) => {
//   const username = typeof req.body.username === 'string' ? req.body.username.trim() : '';
//   const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
//   const password = typeof req.body.password === 'string' ? req.body.password.trim() : '';

//   if (!username || !email || !password) {
//     return res.status(400).json({ message: 'Username, email, and password are required.' });
//   }

//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!emailRegex.test(email)) {
//     return res.status(400).json({ message: 'Please enter a valid email address.' });
//   }

//   try {
//     const alreadyUser = await User.findOne({ where: { email } });

//     if (alreadyUser) {
//       return res.status(409).json({ message: 'User already exists!' });
//     }

//     const newUser = await User.create({
//       username,
//       email,
//       password
//     });

//     return res.status(201).json({
//       message: 'New user entry created',
//       user: {
//         id: newUser.id,
//         username: newUser.username,
//         email: newUser.email
//       }
//     });
//   } catch (error) {
//     console.error('Error creating user:', error);
//     return res.status(500).json({ message: 'Unable to create user' });
//   }
// });

// router.post('/login', async(req,res)=>{
  
//   let username = req.body.username;
//   let email = req.body.email;
//   let password = req.body.password;


//   let CleanedEmail = String(email).trim();
//   const user = await User.findOne({where:{email:CleanedEmail}
//    // ,'$or' :{where:{username:username}}  checking for login in from either email or username for now email
//   })

//   const useremail = user.getDataValue('email');
//   const userpassword = user.getDataValue('password');
//   const user_name = user.getDataValue('username');

//   if(!email && !password){
//     console.log(`please fill in the username/email and password`);
//     res.sendStatus(400).json({message:"User field cannot be epmty please fill in username/email and the password"})
//   }  
 
  
//  else if(CleanedEmail === useremail && password===userpassword){
//     console.log(`user can login`);
//   }

//   res.json({"data":user})
  



   
//  // user.dataValues
//   // if(!email || !password){
//   //   res.json({"message":"the the fields must not be empty"});
//   // }

//   // else if(){}
// })

router.get('/findBy/:id', async (req, res) => {
  try {
   let id =  req.params.id;
    parseInt(id);
   ///console.log(id,typeof(id)) 
   const user = await User.findByPk(id);
      if (user){
       return res.json({"data":user}).sendStatus(200);
      }

      else{
       return  res.sendStatus(404).send('user with that pk canno be found')
      }
    
  } catch (error) {
    console.log(error)
  }
});

module.exports = router;