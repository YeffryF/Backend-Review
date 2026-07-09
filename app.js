const express = require('express')
const app = express()
const PORT = 3000
const { db } = require('./models/index')
const taskRouter = require('./routes/task')
const userRouter = require('./routes/users')

// This is so express undeerstands JSON format from req.body
app.use(express.json())

app.get('/health', (req, res) => {
    res.send({status: "OK"})
})

app.use('/api/tasks', taskRouter)
app.use('/api/users', userRouter)

db.sync().then(() => {
    app.listen(PORT, () => {
    console.log('Server is running on port ' + PORT)
})
})



