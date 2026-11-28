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
const MySQLStore = require('express-mysql-session')(session);

// 1. Configure the XAMPP MySQL database details
const dbOptions = {
    host: 'localhost',
    port: 3306,               // Default XAMPP MySQL port
    user: 'root',             // Default XAMPP username
    password: '',             // Default XAMPP password is empty
    database: 'my-express-db'    // The database you created in phpMyAdmin
};

// 2. Initialize the MySQL session store
const sessionStore = new MySQLStore(dbOptions);

// 3. Mount the session middleware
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

// Optional: Log when the store connects successfully
sessionStore.onReady().then(() => {
    console.log('MySQL session store is connected and ready.');
}).catch(err => {
    console.error('Session store error:', err);
});

//middlewares
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); 
app.use(express.static(path.join(__dirname, 'public')));

// Create a write stream in append mode ('a')
const accessLogStream = fs.createWriteStream(path.join(__dirname, 'access.log'), {
  flags: 'a',
});


// Setup Morgan to write to the file
app.use(morgan({'combined':accessLogStream}));
app.use(logger('dev'));
app.use(cors());
app.disable("x-powered-by"); //Reduce fingerprinting

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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
    console.log(`Successfully connected to MySQL ${process.env.DB_NAME}`);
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

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    console.error('Invalid JSON payload:', err.message);
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  next(err);
});


app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});


app.listen(process.env.PORT, () => {
    console.log(`OUR APP IS listening on port ${process.env.PORT}`);
});
testConnection1()

module.exports = app;