require('dotenv').config()
const express = require('express');
//import { getHome, getServices, getAbout, getdashboard } from '../controllers/indexControllers';
const router  =  express.Router();
const axios = require('axios');
const { configDotenv } = require('dotenv');
const { writeFileSync,readFileSync } = require('fs');
//const {isAuthenticated} = require('../utils/IsLoggedIn.js');

router.get('/address_info', async(req,res)=>{

    const url = `http://ip-api.com/json/`
    const data = await axios.get(url);
    console.log(data);
    res.json({'data':data.data});
})

//home pageURL
router.get('/data', async (req, res) => {
    try {
       
        const url = `https://api.weatherapi.com/v1/current.json?key=${process.env.API_KEY}&q=Johannesburg&aqi=no`;
        const response = await axios.get(url);
        res.json(response.data);
        
        readFileSync('C:\\Users\\motheo\\Documents\\agricorp_weather_api\\src\\data\\data.json', 'utf-8');
        writeFileSync('C:\\Users\\motheo\\Documents\\agricorp_weather_api\\src\\data\\data.json', JSON.stringify(response.data), 'utf-8');

    } catch (error) {
        console.error(error);
        res.status(500).send('Error fetching data');
    }
});
router.get('/',(req,res)=>{
    res.render('home')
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