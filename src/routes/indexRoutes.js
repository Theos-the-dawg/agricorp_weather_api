const express = require('express');
const { getHome, getServices, getAbout } = require('../controllers/indexControllers');
const router  =  express.Router()

//home pageURL
router.get('/home',getHome);
//about us pageURL
router.get('/about',getAbout);
//services pageURL
router.get('/services',getServices);

module.exports = router;