require('dotenv').config();
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const session =require('express-session');
const isAuthenticated = require('../utils/IsLoggedIn');
const axios = require('axios');


router.get('/dashboard/',isAuthenticated,async(req,res)=>{
  console.log(req.session.user)

  try{
   const q = "Springs";
    const  url =`https://api.weatherapi.com/v1/current.json?q${q}=string&aqi=no&pollen=no&lang=string&current_fields=string`;
    
      const response = await axios.get(url, {
      headers: {
        // Use whichever header format the external API expects:
        'Authorization': `Bearer ${process.env.API_KEY}`,
        // OR a custom header like:
        // 'x-api-key': process.env.API_KEY
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Failed to fetch data',
      error: error.message
    });
  }})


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