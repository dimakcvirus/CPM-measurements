const mongoose = require('mongoose')

const TodoSchema = new mongoose.Schema({
    counterparty: {type:String,required: true},
    phone:{type:String, required:true} ,
    address: {type:String,required:true},
    measurementDate:{type:String,required:true},
    comment: {type:String},
    surveyor:{type:String},
    manager: {type:String,},

},{timestamps:true})


const Todo = mongoose.model("Task", TodoSchema)
module.exports = Todo
