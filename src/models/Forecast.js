const {Sequelize, DataTypes, DATEONLY} = require('sequelize')

const Forecast = new Sequelize(sequelize.define("Forecast",{
    id:{  type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true, // <-- CRITICAL: Tells Sequelize and MySQL to auto-increment
    allowNull: false
  },
    city:{
        type:DataTypes.STRING,
        allowNull:false,
        autoIncrement:true,
    },
    province:{
        type:DataTypes.STRING,
     validate:{len: [1, 10]}
    },
    latitude: {
        type:DataTypes.DECIMAL,
        allowNull:false
    },
    longitude:{
        type:DataTypes.DECIMAL,
        allowNull:false
    }
}));


module.exports = Location;