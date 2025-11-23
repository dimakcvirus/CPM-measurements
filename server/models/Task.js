const mongoose = require('mongoose')

const TodoSchema = new mongoose.Schema({
    counterparty: {type: String, required: true},
    phone: {type: String, required: true},
    address: {type: String, required: true},
    measurementDate: {type: String, required: true},
    comment: {type: String},
    surveyor: {type: String},
    manager: {type: String,},
    images: {type: [String], default: []},
    comments: {type: [String], default: []},
}, {timestamps: true})


const Todo = mongoose.model("Task", TodoSchema)
module.exports = Todo
