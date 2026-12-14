const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');

router.get('/register',(req,res)=>{
  res.render('register')})
 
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

 router.post('/login',async(req,res)=>{ 
  let username = req.body.username;
  let email = req.body.email;
  let password = req.body.password;


  let CleanedEmail = String(email).trim();
  const user = await User.findOne({where:{email:CleanedEmail}
   // ,'$or' :{where:{username:username}}  checking for login in from either email or username for now email
  })

  const useremail = await user.get("email")
  const userpassword = await user.get("password")
  const user_name = await user.get("username")

  if(!email && !password){
    console.log(`please fill in the username/email and password`);
    res.sendStatus(400).json({message:"User field cannot be epmty please fill in username/email and the password"})
  }  
   
 else if(CleanedEmail === useremail && password===userpassword){
    console.log(`user can login`);
  }
    req.session.regenerate((err) => {
    if (err) return res.status(500).send('Session error');
    console.log(req.session.user = { id: user.id, username: user.username });
    res.redirect('/dashboard');
})})


 router.get("/logout", (req,res)=>{ 
 if (req.session) {
    req.session.destroy((err) => {
      if (err) {
        console.error("Session destruction error:", err);
        return res.status(500).json({ message: "Could not log out, please try again" });
      }
      // 2. Clear the cookie on the client ('connect.sid' is the default name)
      res.clearCookie("connect.sid");
      return res.status(200).json({ message: "Logged out successfully" });
    });
  } else {
    // 3. Use .status(400) instead of .sendStatus(400) before .json()
    return res.status(400).json({ message: "Issues with route: session not found" });
  }})
 
 module.exports = router;