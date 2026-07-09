const { Sequelize, DataTypes } = require("sequelize")

const db = new Sequelize("postgres://localhost:5431/task_api", {
    logging: false,
})

module.exports = db;