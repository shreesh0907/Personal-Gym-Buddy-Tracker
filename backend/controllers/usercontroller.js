//Importing the dependencies
const express = require('express')
const User = require('../models/usermodel')
const jwt = require('jsonwebtoken')

const createToken = (_id) => {
    return jwt.sign({_id}, process.env.SECRET, {expiresIn: '3d'})
}

//login user
exports.loginUser = async(req,res) => {
     const { email, password } = req.body || {}
    try {
        const user = await User.login(email, password)
        //Create a token
        const token = createToken(user._id)

        res.status(200).json({
            message: "You are successfully logged in",
            email: user.email,
            token
        })
    }
    catch(error){
        res.status(400).json({error: error.message})
    }
    
}

//signup user
exports.signupUser = async(req,res) => {
    const { email, password } = req.body || {}
    try {
        const user = await User.signup(email, password)
        //Create a token
        const token = createToken(user._id)
        res.status(201).json({
            message: "You are successfully signed up",
            email: user.email,
            token})
    }
    catch(error){
        res.status(400).json({error: error.message})
    }
    
}
