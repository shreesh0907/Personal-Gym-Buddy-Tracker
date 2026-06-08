const mongoose = require ('mongoose')
const bcrypt = require('bcrypt')
const validator = require('validator')

//Signup Schema
const Schema = mongoose.Schema
const userSchema = new Schema({
    email:{
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
})

//Static Signup Method
userSchema.statics.signup = async function(email, password){
    //Error Handling in Signup
    const exists = await this.findOne({email})
    if (!email || !password){
        throw new Error('All fields are mandatory!')
    }
    if (!validator.isEmail(email)){
        throw new Error('Email is not valid')
    }
    if (!validator.isStrongPassword(password)){
        throw new Error('Please enter a stronger password')
    }
    if (exists){
        throw new Error('A user with this email already exists!')
    }

    //Password Encrypter
    const salt = await bcrypt.genSalt(10)
    const hash = await bcrypt.hash(password, salt)

    //Saving the email and password in the database
    const user = await this.create({email, password: hash})

    //Returning the user
    return user
}

//Static Login Method
userSchema.statics.login = async function(email, password){
    //Error Handling in Login
    const user = await this.findOne({email})
    if (!email || !password){
        throw new Error('All fields are mandatory!')
    }
    if (!user){
        throw new Error('Incorrect Email ID!')
    }
    const match = await bcrypt.compare(password, user.password)
    if (!match){
        throw new Error('Incorrect Password')
    }

    //Returning the user
    return user
}

module.exports = mongoose.model('User', userSchema)