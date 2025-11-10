const mongoose = require('mongoose')

const TaskSchema = new mongoose.Schema({
    login: {type: String, required: true},
    date: {type:Date},
    counterparty: {type:String,required: true},
    surveyor: {type:String,required:true},
    comment: {type:String},
    manager: {type:String, required:true},
    phone:{type:String, required:true} ,
    address: {type:String,required:true},

},{timestamps:true})


const Task = mongoose.model("Task", TaskSchema)
module.exports = Task
