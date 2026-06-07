const mongoose  = require('mongoose');

//{id,username,email,password,date_reg}
const User = new mongoose.Schema({

"unique_id":{
    type:String,
    required:true,
    unique:true,

},

"id":{
    type:Number,
    required:true,
},
"username":{
    type:String,
    required:true
},

"email":{
    type:String,
    required:true
},

"password":{
    type:String,
    required:true},
    
"date_reg":{
    type:Object,
    required:true,
    default:Date.now}


})

module.exports = mongoose.model("User",User);