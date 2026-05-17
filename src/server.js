require('dotenv').config();
const express = require('express');
const path = require('path');
const axios = require('axios');
const app = express();
const session = require('express-session');
const port = 3000;



app.set("view engine", "ejs");
app.set(express.static(path.join(__dirname, 'public')));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(session({
    
  resave: false, // don't save session if unmodified
  saveUninitialized: false, // don't create session until something stored
  secret: 'mykey'
  }));

const indexRoutes = require('../src/routes/indexRoutes');
const usersRoutes = require('../src/routes/usersRoutes');

app.use('/',indexRoutes);
app.use('/users',usersRoutes);

app.get('/fetch-data', async (req, res) => {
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

app.listen(port, () => {
    console.log(`OUR APP IS listening on port ${port}`);
});
