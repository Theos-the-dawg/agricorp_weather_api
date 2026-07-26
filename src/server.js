require('dotenv').config();
const express = require('express');
const path = require('path');
const axios = require('axios');
const app = express();
const session = require('express-session');
const cors = require('cors')
const logger = require('morgan');
//const {DB_HOST,DB_PORT,DB_NAME,DB_USER, PORT, URI } = process.env;
const mysql = require('mysql2');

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

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,          // XAMPP default is an empty string
  database: process.env.DB_NAME,      // Replace with your database name
  port:  process.env.DB_PORT,            
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// const pool2 = mysql.createPool({
//   host: 'sql5.freesqldatabase.com',
//   user: 'sql5831832',
//   password: 'gvrhrduLFk',          // XAMPP default is an empty string
//   database: 'sql5831832',      // Replace with your database name
//   port:  3306,            
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0
 
// })

const db = pool.promise();// this prevents callback hell and allows use to create functions with this promise making it eaiser for 
//const db2 = pool2.promise()

// Test the database connection on server startup
async function testConnection1() {
  try {

    await db.query('SELECT 1');
    console.log('Successfully connected to XAMPP MySQL database!');
  } catch (error) {
  console.error(`Fail connection failed:`, error.message);
  }
}
async function testConnection2() {
  try {

    await db2.query('SELECT 1');
    console.log(`Successfully connected to freesqldatabasedb database!`);
  } catch (error) {
  console.error(`Fail connection failed:`, error.message);
  }
}
testConnection1();

    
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
app.listen(process.env.PORT, () => {
    console.log(`OUR APP IS listening on port ${process.env.PORT}`);
});
