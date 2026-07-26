const mysql = require("mysql2");
const {Sequelize,DataTypes} = require("sequelize");

const sequelize = new Sequelize("my_expres_db","root","",
  {
    host:'127.0.0.1',
    port:4306,
    dialect:'mysql'
  });

const User = sequelize.define('User', {
  First_Name: DataTypes.STRING, 
  Last_Name: DataTypes.STRING,
  Email: DataTypes.STRING,
  password: DataTypes.STRING,
  date_reg: DataTypes.DATE,
  
  tableName: 'Users'

});

module.exports = User;
