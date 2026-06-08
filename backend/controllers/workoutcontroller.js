const express = require('express')
const workoutmodel = require('../models/workoutmodel')

//Get all the workouts
exports.getWorkouts = async(req,res) => {
    const user_id = req.user._id
    try {
        const workout = await workoutmodel.find({user_id})
        res.status(200).json({
           data: workout
        })
    }
    catch(error){
        res.status(400).json({
            error: error.message
        })
    }
}

//Create a new workout
exports.createWorkout = async(req,res) => {
    const {title, load, reps} = req.body
    if(!title || !load || !reps){
    return res.status(400).json({
      success: false,
      error: 'Please fill out all the fields!'
    })
    }
    try {
        const user_id = req.user._id
        const workout = await workoutmodel.create({title, load, reps, user_id})
        res.status(200).json({
           message: "The workout has been added",
           data: workout
        })
    }
    catch(error){
        res.status(400).json({
            error: error.message
        })
    }
}

//Get a single workout by its Id
exports.getWorkoutById = async(req,res) => {
    const {id} = req.params;
    try {
        const workout = await workoutmodel.findById(id)
        res.status(200).json({
           data: workout
        })
    }
    catch(error){
        res.status(400).json({
            error: error.message
        })
    }
}

//Delete a single workout by its Id
exports.deleteWorkoutById = async(req,res) => {
    const {id} = req.params;
    try {
        const workout = await workoutmodel.findByIdAndDelete(id)
        res.status(200).json(workout)
    }
    catch(error){
        res.status(400).json({
            error: error.message
        })
    }
}

//Updates a single workout by its Id 
exports.updateWorkoutById = async(req,res) => {
    const {id} = req.params;
    const {data} = req.body;
    try {
        const updatedWorkout = await workoutmodel.findByIdAndUpdate(
            id,
            data,
            {new: true}
        )
        res.status(200).json({
           message: "The workout has been updated",
           data: updatedWorkout
        })
     }
    catch(error){
        res.status(400).json({
            error: error.message
        })
    }
}