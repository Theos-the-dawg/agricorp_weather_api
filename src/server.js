require('dotenv').config();
const express = require('express');
const path = require('path');
const axios = require('axios');
const app = express();
const session = require('express-session');
const cors = require('cors')
const mongoose = require('mongoose');
const logger = require('morgan');
const { PORT, URI } = process.env;


app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());
app.use(logger('dev'))
app.disable("x-powered-by"); //Reduce fingerprinting
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(session({
    secret: 'mykeyforproject', // Used to sign the session ID cookie
    resave: false,                        // Avoids saving session if unmodified
    saveUninitialized: false,             // Don't create sessions until something is stored
    cookie: { 
        maxAge: 60000 * 10,               // Cookie expires in 10 minutes
        secure: false,                    // Set to true if using HTTPS
        httpOnly: true                    // Prevents client-side JS from accessing the cookie
    }
}));

//Database connection

//mongoose.promise = global.Promise;
mongoose.set("strictQuery", false);
mongoose.connect(URI)
    .then(() => console.log('Connected to database'))
    .catch((err) => console.log(err));
//URLS -ENDPOINTS / ROUTES
const indexRoutes = require('./routes/indexRoutes');
const usersRoutes = require('./routes/usersRoutes');
const authRoutes = require('./routes/authRoutes');
//ACTUAL ENDPOINTS FOR ROUTES
app.use('/', indexRoutes);
app.use('/users', usersRoutes);
app.use('/auth', authRoutes);

 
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

//const port = PORT || 3000;
app.listen(PORT, () => {
    console.log(`OUR APP IS listening on port ${PORT}`);
});
