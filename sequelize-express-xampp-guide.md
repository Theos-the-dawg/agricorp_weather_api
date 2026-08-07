# Sequelize + Express.js + XAMPP (MySQL) — Full Breakdown

This guide walks through connecting an Express.js API to a MySQL database managed through XAMPP, using Sequelize as the ORM.

---

## 1. The Big Picture

| Tool                 | Role                                                                                                                  |
| -------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **XAMPP**      | Local server stack (Apache + MySQL/MariaDB + phpMyAdmin). We only need the**MySQL** part here.                  |
| **MySQL**      | The actual database engine, running on port`3306` by default.                                                       |
| **Express.js** | Your Node.js web framework that handles routes/requests.                                                              |
| **Sequelize**  | An ORM (Object-Relational Mapper) — lets you interact with MySQL using JavaScript objects/models instead of raw SQL. |

Flow: **Client → Express route → Sequelize model → MySQL (via XAMPP) → response back**

---

## 2. Set Up XAMPP

1. Install XAMPP and open the **XAMPP Control Panel**.
2. Start the **MySQL** module (you don't need Apache unless you're serving PHP too).
3. Click **Admin** next to MySQL to open **phpMyAdmin** (`http://localhost/phpmyadmin`).
4. Create a new database, e.g. `myapp_db`.

Default XAMPP MySQL credentials:

- Host: `127.0.0.1` or `localhost`
- Port: `3306`
- User: `root`
- Password: *(blank by default)*

---

## 3. Initialize Your Node/Express Project

```bash
mkdir myapp-backend && cd myapp-backend
npm init -y
npm install express sequelize mysql2 dotenv
npm install --save-dev nodemon
```

- `express` — the server framework
- `sequelize` — the ORM
- `mysql2` — the actual MySQL driver Sequelize uses under the hood
- `dotenv` — for environment variables
- `nodemon` — auto-restarts server on file changes (dev only)

---

## 4. Project Structure

```
myapp-backend/
├── config/
│   └── database.js
├── models/
│   ├── index.js
│   └── user.js
├── routes/
│   └── userRoutes.js
├── controllers/
│   └── userController.js
├── .env
├── server.js
└── package.json
```

---

## 5. Environment Variables (`.env`)

```env
DB_NAME=myapp_db
DB_USER=root
DB_PASSWORD=
DB_HOST=127.0.0.1
DB_DIALECT=mysql
PORT=5000
```

---

## 6. Configure the Sequelize Connection (`config/database.js`)

```js
require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    logging: false, // set to console.log to see raw SQL queries
  }
);

module.exports = sequelize;
```

---

## 7. Create a Model (`models/user.js`)

```js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
}, {
  tableName: 'users',
  timestamps: true, // adds createdAt / updatedAt columns
});

module.exports = User;
```

---

## 8. Models Index (`models/index.js`)

Useful once you have multiple models with relationships (hasMany, belongsTo, etc.):

```js
const sequelize = require('../config/database');
const User = require('./user');

// Example of a future relationship:
// const Post = require('./post');
// User.hasMany(Post);
// Post.belongsTo(User);

module.exports = { sequelize, User };
```

---

## 9. Controller (`controllers/userController.js`)

```js
const { User } = require('../models');

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const newUser = await User.create({ name, email });
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    await user.update(req.body);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    await user.destroy();
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
```

---

## 10. Routes (`routes/userRoutes.js`)

```js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getAllUsers);
router.post('/', userController.createUser);
router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
```

---

## 11. Main Server File (`server.js`)

```js
require('dotenv').config();
const express = require('express');
const sequelize = require('./config/database');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());

app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;

sequelize.authenticate()
  .then(() => {
    console.log('✅ Connected to MySQL via Sequelize');
    return sequelize.sync(); // creates tables if they don't exist
  })
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('❌ Unable to connect to the database:', err);
  });
```

---

## 12. Run It

```bash
npx nodemon server.js
```

Test with Postman/Insomnia/curl:

```bash
POST http://localhost:5000/api/users
Content-Type: application/json

{ "name": "Jane Doe", "email": "jane@example.com" }
```

Check phpMyAdmin — a `users` table should now exist in `myapp_db` with the new row.

---

## 13. Sequelize `sync()` Options (Know the Difference)

| Method                              | Behavior                                                     |
| ----------------------------------- | ------------------------------------------------------------ |
| `sequelize.sync()`                | Creates table if it doesn't exist; leaves it alone otherwise |
| `sequelize.sync({ force: true })` | **Drops** and recreates tables — data loss, dev only  |
| `sequelize.sync({ alter: true })` | Adjusts existing tables to match model changes               |

⚠️ In production, use **migrations** (`sequelize-cli`) instead of `sync()`.

---

## 14. Common Sequelize Queries Cheat Sheet

```js
// Find all
await User.findAll();

// Find with condition
await User.findAll({ where: { name: 'Jane Doe' } });

// Find one
await User.findOne({ where: { email: 'jane@example.com' } });

// Find by primary key
await User.findByPk(1);

// Create
await User.create({ name: 'John', email: 'john@example.com' });

// Update
await User.update({ name: 'New Name' }, { where: { id: 1 } });

// Delete
await User.destroy({ where: { id: 1 } });

// Ordering & limiting
await User.findAll({ order: [['createdAt', 'DESC']], limit: 10 });
```

---

## 15. Common Errors & Fixes

| Error                                         | Cause                      | Fix                                                                                                      |
| --------------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------- |
| `ECONNREFUSED 127.0.0.1:3306`               | MySQL not running in XAMPP | Start MySQL module in XAMPP Control Panel                                                                |
| `Access denied for user 'root'@'localhost'` | Wrong password in`.env`  | XAMPP default password is blank — check`.env` matches                                                 |
| `Unknown database 'myapp_db'`               | DB not created yet         | Create it in phpMyAdmin first                                                                            |
| `ER_NOT_SUPPORTED_AUTH_MODE`                | MySQL auth plugin mismatch | Run in phpMyAdmin SQL tab:`ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY '';` |

---

## 16. Optional: Using Sequelize CLI (Migrations & Seeders)

```bash
npm install --save-dev sequelize-cli
npx sequelize-cli init
```

This generates `config/config.json`, `migrations/`, `seeders/`, and `models/` folders, giving you a more production-ready workflow:

```bash
npx sequelize-cli model:generate --name User --attributes name:string,email:string
npx sequelize-cli db:migrate
```

---

## Summary

1. XAMPP → runs MySQL locally.
2. Sequelize → connects Express to MySQL and maps tables to JS models.
3. Express → exposes routes/controllers that call Sequelize methods.
4. `sequelize.sync()` (dev) or CLI migrations (production) keep your schema in sync with your models.
