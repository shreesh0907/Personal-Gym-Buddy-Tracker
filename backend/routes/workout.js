const express = require('express')
const workoutmodel = require('../models/workoutmodel')
const { createWorkout, getWorkouts, getWorkoutById, deleteWorkoutById, updateWorkoutById } = require('../controllers/workoutcontroller')
const requireAuth = require('../middleware/requireAuth')
const router = express.Router()
router.use(requireAuth)

/*  
    Route and Method: [GET /api/workouts]
    Description: Get all the workout docs
    Access: Public
    Parameters: None
*/
router.get('/', getWorkouts)

/*  
    Route and Method: [POST /api/workouts]
    Description: Create a new workout doc
    Access: Public
    Parameters: None
*/
router.post('/', createWorkout)

/*  
    Route and Method: [GET /api/workouts/:id]
    Description: Get a single workout doc
    Access: Public
    Parameters: id
*/
router.get('/:id', getWorkoutById)

/*  
    Route and Method: [UPDATE /api/workouts/:id]
    Description: Update a single workout doc
    Access: Public
    Parameters: id
*/
router.patch('/:id', updateWorkoutById)

/*  
    Route and Method: [DELETE /api/workouts/:id]
    Description: Delete a single workout doc
    Access: Public
    Parameters: id
*/
router.delete('/:id', deleteWorkoutById)

module.exports = router
