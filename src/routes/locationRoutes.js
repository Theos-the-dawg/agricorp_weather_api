require('dotenv').config();
const express = require('express');
const router =  express.Router();
const axios = require('axios');
const {apiKey} = process.env.API_KEY;
  

router.get("/data/:text",async(req,res)=>{
 const q = req.params.text;
   const  url =`https://api.weatherapi.com/v1/current.json?${q}=string&aqi=no&pollen=no&lang=string&current_fields=string` 
   const response = await axios.get(url);
   res.json({"data":response})
    
}); 



module.exports = router;