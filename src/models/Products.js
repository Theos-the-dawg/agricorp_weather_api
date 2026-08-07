const {Sequelize, DataTypes} = require('sequelize')
//const sequelize = require

const Product = new Sequelize(sequelize.define("Product",{

    Name:DataTypes.STRING,
    price:DataTypes.FLOAT,

}
))


module.exports = Product;