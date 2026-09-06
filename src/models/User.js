const {DataTypes} = require('sequelize'); 
const sequelize = require('../configs/db');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
   // autoIncrement: true
    autoIncrement: true, // <-- CRITICAL: Tells Sequelize and MySQL to auto-increment
    allowNull: false
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    //validate:{ len: [8, 100] } --ensure validations at a later point in time
  },
  Date_Reg:{
    type:DataTypes.DATE,
    defaultValue:Date.now()
  }
}, {
  tableName: 'users',
  timestamps: false,
  freezeTableName: true
});

module.exports = User;
//module.exports.sequelize = sequelize;
