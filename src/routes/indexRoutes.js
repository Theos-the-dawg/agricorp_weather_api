const express = require('express');
//import { getHome, getServices, getAbout, getdashboard } from '../controllers/indexControllers';
const router  =  express.Router();
const {isAuthenticated} = require('../utils/IsLoggedIn.js');

//home pageURL
router.get('/home',(req,res)=>{
    res.render('home')
});
//about us pageURL
router.get('/home',(req,res)=>{
    res.render('about')
});
//services pageURL
router.get('/home',(req,res)=>{
    res.render('services')
});

router.get('/dashboard',(req,res)=>{
    res.render('home')
});

module.exports = router;