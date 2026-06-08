//Importing our packages
const express = require('express')
const dotenv = require('dotenv')
const workoutRoutes = require('./routes/workout')
const userRoutes = require('./routes/user')
const mongoose = require('mongoose')
const connectDB = require('./config/globaldbconnection')
const workoutModel = require('./models/workoutmodel')

//Creating the Express app
const app = express()

//Configuring .env
dotenv.config()

//MiddleWare
app.use(express.json())
app.use((req, res, next) => {
    console.log(req.path, req.method)
    next()
})

//Routes
app.use('/api/workouts', workoutRoutes)
app.use('/api/user', userRoutes)

//Database Connection
connectDB();

//Express Listening on the Port
const port = process.env.port
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port} and connected to our database`);
})