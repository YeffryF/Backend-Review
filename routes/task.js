const express = require('express')
const Router = express.Router()
const { Task } = require('../models')

Router.get('/', async (req, res) => {
    const tasks = await Task.findAll()
    res.status(200).json(tasks)
})

Router.get('/:id', async (req, res) => {
    const match = await Task.findByPk(Number(req.params.id))
    res.send(200).json(match)
})

Router.post('/', async (req, res) => {
    const newTask= await Task.create(req.body)
    res.status(201).json(newTask)
})

Router.patch('/:id', async (req, res) => {
    const task = await Task.findByPk(Number(req.params.id))
    if(!task) {
        return res.status(404).json({message: "task not found"})
    }
    await task.update(req.body)
    res.status(200).json(task)

})

Router.delete('/:id', async (req, res) => {
    const task = await Task.findByPk(Number(req.params.id))
    if(!task) {
        return res.status(404).json({message: "task not found"})
    }
    await task.destroy()
    res.sendStatus(204)
})

module.exports = Router

