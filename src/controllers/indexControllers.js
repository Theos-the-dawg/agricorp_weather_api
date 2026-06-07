const express =require('express');

//Gets the home page
exports.getHome = (req,res) =>{
    res.render('home');
    
};
//Gets the about page
exports.getAbout = (req,res)=>{
res.render('about');
};
//Gets the services page
exports.getServices =(req,res)=>{
    res.render('services');
};

exports.getDashboard=(req,res)=>{

    res.render("dashboard")
}

module.exports = router