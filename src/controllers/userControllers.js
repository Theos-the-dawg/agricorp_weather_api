const User = require('../models/User');
const usersData = require('../data/dummyData.json');
const fs = require('fs');



exports.getUsers = async (req, res) => {
const users = usersData.map(users=>{
  //needs to uer return as it is the only way to properly use the map function can return single object values but in order to see multiple values we have to put it in am json and use return///
  return {id: users.id,
  username:  users.username,
  email:  users.email,
  password:  users.password}
  
});
 return res.json(users)};

///create a user option 1;
exports.makeuser = async (req,res) => {

  //read the file as it is
  fs.readFile('./data/dummyData.json', 'utf8', (err, data) => {
    if (err) {
        console.error("Error reading file:", err);
        return;
    }})
  //Find the last ID of my users and add one more for registering my user   
    const last_user_id = usersData.at(-1);
    const id = parseInt(last_user_id.id) + 1;
    const username = req.body.username;
    const email = req.body.email;
    const password = req.body.password;
    const person = {username,email,password};

try {

 console.log()
 //console.log(usersData);

       // 3. Modify the data (e.g., push to an array)
        usersData.push(person);

        // 4. Write the updated data back to the file
        fs.writeFile('./data/dummyData.json', JSON.stringify(usersData, null, 2), (err) => {
            if (err) console.error("Error writing file:", err);
            else console.log("File updated successfully!");
        });
    } catch (parseErr) {
        console.error("Error parsing JSON:", parseErr);
    }
};


//Code was given for creating a user form a models standpoint
exports.login = async(req,res)=>{
  res.render('login')
}
exports.login = async(req,res)=>{
 var  {username, email, password} = req.body;
 var user_login = usersData.find(user => user.username===username && user.email===email && user.password===password);
 
 if (!user_login){
  console.log(`${req.body.username,req.body.email} not found`);
  res.SendStatus(404).Json(user_login)
 }
 else{
res.SendStatus(200).redirect('home')
}}
exports.logedIn = async(req,res)=>{
   

}