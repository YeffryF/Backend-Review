const express = require("express");
const Router = express.Router();
const { Op } = require("sequelize");
const { Task } = require("../models");


Router.get("/", async (req, res) => {
    // 1. Drop these logs here to check Express communication
  console.log("--- DEBUG START ---");
  console.log("Full URL Requested:", req.originalUrl);
  console.log("Parsed req.query:", req.query);
  console.log("--- DEBUG END ---");
  const { search, status, minPriority } = req.query;
  const where = {};

  if (status) {
    where.status = status; // exact match
  }

  if (search) {
    where.title = { [Op.iLike]: `%${search}%` }; // contains, case-insensitive
  }

  if (minPriority) {
    where.priority = { [Op.gte]: minPriority }; // greater than or equal
  }

  const tasks = await Task.findAll({ where });
  res.json(tasks);
});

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

