require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const axios = require('axios');
const session = require('express-session');
const cors = require('cors')
const logger = require('morgan');
const {DB_HOST,DB_PORT,DB_NAME,DB_USER, PORT, URI ,SESSION_KEY } = process.env;
const mysql = require('mysql2');
const app = express();
const  morgan = require('morgan');

const requestLogger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const route = req.url;
    const headers = req.headers;

    console.log(`[${timestamp}] ${method} to ${route}`);
    console.log('Headers:', JSON.stringify(headers, null, 2));

    // Crucial: Call next() to move to the next middleware or route handler
    next(); 
};

//middlewares
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); 
app.use(express.static(path.join(__dirname, 'public')));

// Create a write stream in append mode ('a')
const accessLogStream = fs.createWriteStream(path.join(__dirname, 'access.log'), {
  flags: 'a',
});

// Setup Morgan to write to the file
app.use(morgan('combined', { stream: accessLogStream }));

app.use(cors());
app.use(logger('dev'))
app.disable("x-powered-by"); //Reduce fingerprinting

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_KEY, // Used to sign the session ID cookie
    resave: false,                        // Avoids saving session if unmodified
    saveUninitialized: false,             // Don't create sessions until something is stored
    cookie: { 
        maxAge: 60000 * 10,               // Cookie expires in 10 minutes
        secure: false,                    // Set to true if using HTTPS
        httpOnly: true                    // Prevents client-side JS from accessing the cookie
    }
}));
app.use(requestLogger);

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



const db = pool.promise();// this prevents callback hell and allows use to create functions with this promise making it eaiser for 


// Test the database connection on server startup
async function testConnection1() {
  try {

    await db.query('SELECT * From users');

   // await db.query('SELECT * FROM users');
    console.log(`Successfully connected to XAMPP MySQL ${process.env.DB_NAME}`);
  } catch (error) {
  console.error(`Fail connection failed:`, error.message);
  }}

    
//URLS -ENDPOINTS / ROUTES
const indexRoutes = require('./routes/indexRoutes');
//Something is breaking in these routes
const locationRoutes = require('./routes/locationRoutes');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');;
//const authRoutes = require('./routes/authRoutes');

//ACTUAL ENDPOINTS FOR ROUTES
app.use('/', indexRoutes);
app.use('/auth',authRoutes);
app.use('/user', userRoutes);
app.use('/location',locationRoutes);
//app.use('/auth', authRoutes);

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    console.error('Invalid JSON payload:', err.message);
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  next(err);
});

// app.use((req,res,next)=>{
//   console.log(`${req.method} ${req.url}`)
// })

app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

//const port = PORT || 3000;
app.listen(process.env.PORT, () => {
    console.log(`OUR APP IS listening on port ${process.env.PORT}`);
});
testConnection1()

module.exports = app;