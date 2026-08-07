const express = require('express');
//import { getHome, getServices, getAbout, getdashboard } from '../controllers/indexControllers';
const router  =  express.Router();
const {isAuthenticated} = require('../utils/IsLoggedIn.js');

//home pageURL
router.get('/data', async (req, res) => {
    try {
        // Corrected URL structure using template literals (backticks)
        // WeatherAPI uses 'key' as the parameter name
        const url = `https://weatherapi.com${process.env.API_KEY}&q=Johannesburg&aqi=no`;
        
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        console.error(error);
        res.status(500).send('Error fetching data');
    }
});

router.get('/home',(req,res)=>{
    res.render('home')
});
//about us pageURL
router.get('/about',(req,res)=>{
    res.render('about')
});
//services pageURL
router.get('/services',(req,res)=>{
    res.render('services')
});

router.get('/dashboard',(req,res)=>{
    res.render('home')
});

module.exports = router;