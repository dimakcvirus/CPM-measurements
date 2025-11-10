const Router = require('express')
const User = require("../models/User")
const mapUser = require('../helpers/mapUser')

const router = new Router()



router.post('/post',async (req,res) => {
    try{
        const {name,password,role} = request.body
        const user = await User.create({name,password,role})
        res.json({user:mapUser(user)})
    } catch (e){
        res.status(500).json(e)
    }
})


