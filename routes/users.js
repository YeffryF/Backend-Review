const express = require('express')
const { User } = require('../models/index')
const Router = express.Router()

Router.get('/', async (req, res, next) => {
    try {
        if(!req.query.email) {
            const users = await User.findAll()
            return res.status(200).json(users)
        }
        const emailQuery = req.query.email
        const user = await User.findOne({
            where: {
                email: emailQuery
            }
        })
        if(!user) {
            return res.status(404).json({message: "User not found"})
        }
        res.status(200).json(user)
    } catch (error) {
        next(error)
    }
})

module.exports = Router