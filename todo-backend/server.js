const express = require('express');
const mongoose = require('mongoose')
const cors = require('cors')
const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/todolist")
    .then(() => console.log("DB connected"))
    .catch((error) => console.log(error))

const todoSchema = new mongoose.Schema({
    title: String,
    description: String
})

const todoModel = mongoose.model("todo", todoSchema)

let todos = [];

app.post('/todos', async (req, res) => {
    const { title, description } = req.body;
    try {
        const tasks = new todoModel({ title, description })
        await tasks.save();
        res.status(201).json(tasks)
    }
    catch (error) {
        console.log(error)
        res.send(500)
    }
})

app.get('/todos', async (req, res) => {
    try {
        const gettasks = await todoModel.find();
        res.json(gettasks);
    }
    catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message })
    }

})

app.put('/todos/:id', async (req, res) => {
    const { title, description } = req.body
    try {
        const tid = req.params.id
        const updatedtodo = await todoModel.findByIdAndUpdate(
            tid,
            { title, description },
            { new: true }
        )
        if (!updatedtodo) {
            return res.status(404).json({ message: "Todo not found" })
        }
        res.json(updatedtodo)
    }
    catch (error) {
        console.log(error)
        res.send(500).json({ message: error.message })
    }
})

app.delete('/todos/:id', async (req, res) => {
    try {
        const tid = req.params.id
        await todoModel.findByIdAndDelete(tid)
        res.status(204).send("Task Deleted")
    }
    catch (error) {
        console.log(error)
        res.send(500).json({ message: error.message })
    }
})

const port = 8000;
app.listen(port, () => {
    console.log("Server is listening to port: " + port);
})