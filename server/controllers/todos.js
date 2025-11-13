const Todo = require('../models/Task')
async function addTask(data) {
    const newTodo = new Todo(data); // создаём документ
    await newTodo.save();           // сохраняем его в MongoDB
    return newTodo;
}


module.exports= {
    addTask,
}
