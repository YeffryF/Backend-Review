const { DataTypes } = require('sequelize')
const dbConnection = require('../db');


const User = dbConnection.define('User', {
    name: {
        type: DataTypes.STRING, 
        allowNull: false, 
        validate: {notEmpty: true } 
    },
    email: {
        type: DataTypes.STRING, 
        allowNull: false, 
        validate: {isEmail: true }, 
        unique: true 
    },
    password: {
        type: DataTypes.STRING, 
        allowNull: false,
        validate: { len: [8, 100]}
    }
})

module.exports = User;
