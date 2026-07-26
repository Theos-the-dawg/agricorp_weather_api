const {Sequelize, DataTypes} = require('sequelize')


const sequelize = new Sequelize(sequelize.define("Product",{

    Name:DataTypes.STRING,
    price:DataTypes.FLOAT,
    
}
))


module.exports = "";