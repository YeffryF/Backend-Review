const {DataTypes} = require('sequelize')
const dbConnection = require('../db')

const Task = dbConnection.define('Task', {
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    priority: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: "todo"
    }
})

module.exports = Task