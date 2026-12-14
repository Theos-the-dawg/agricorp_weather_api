require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const cors = require('cors')
const {DB_HOST,DB_PORT,DB_NAME,DB_USER, PORT, URI ,SESSION_KEY,SECERT_KEY} = process.env;
const mysql = require('mysql2');
const winston = require('winston');
const { combine, timestamp, errors, json } = winston.format;
const app = express();

var morgan = require('morgan');

//middlewares
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); 
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());
app.disable("x-powered-by"); //Reduce fingerprinting
app.use(express.json());// ensures our json will be readible
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SECERT_KEY, // Used to sign the session ID cookie (use an env variable in production)
  resave: false,             // Prevents saving sessions that weren't modified
  saveUninitialized: false,  // Prevents creating empty sessions for unauthenticated visitors
  cookie: {
    httpOnly: true,          // Prevents client-side JS from reading the cookie
    secure: false,           // Set to true if using HTTPS in production
    maxAge: 1000 * 60 * 60   // Session lifetime in milliseconds (e.g., 1 hour)
  }
}))



const logger = winston.createLogger({
  level: 'http',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'Logs/http.log' })
  ]
});

// Route Morgan output into Winston's 'http' level
const stream = {
  write: (message) => logger.http(message.trim())
};

app.use(morgan('combined', { stream }));

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,          // XAMPP default is an empty string
  database: process.env.DB_NAME,      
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
    console.log(`Successfully connected to ${process.env.DB_NAME}`);
  } catch (error) {
  console.error(`Fail connection failed:`, error.message);
  }}
    
//URLS -ENDPOINTS / ROUTES
const indexRoutes = require('./routes/indexRoutes');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const locationRoutes = require('./routes/LocationRoutes');

//ACTUAL ENDPOINTS FOR ROUTES
app.use('/', indexRoutes);
app.use('/auth',authRoutes);
app.use('/user', userRoutes);
app.use('/location',locationRoutes);


app.listen(process.env.PORT, () => {
    console.log(`OUR APP IS listening on port ${process.env.PORT}`);
});
testConnection1()

module.exports = app;