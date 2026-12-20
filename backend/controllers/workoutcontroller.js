const workoutmodel = require('../models/workoutmodel');

// Get all workouts belonging to the authenticated user
exports.getWorkouts = async (req, res) => {
    const user_id = req.user._id;

    try {
        const workouts = await workoutmodel.find({ user_id });
        return res.status(200).json({ success: true, data: workouts });
    } catch (error) {
        return res.status(400).json({ success: false, error: error.message });
    }
};

// Create a workout for the authenticated user
exports.createWorkout = async (req, res) => {
    const { title, load, reps } = req.body;

    if (!title || load === undefined || reps === undefined) {
        return res.status(400).json({
            success: false,
            error: 'Please fill out all the fields!'
        });
    }

    try {
        const workout = await workoutmodel.create({
            title,
            load,
            reps,
            user_id: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: 'The workout has been added',
            data: workout
        });
    } catch (error) {
        return res.status(400).json({ success: false, error: error.message });
    }
};

// Get one workout, but only if it belongs to the authenticated user
exports.getWorkoutById = async (req, res) => {
    const { id } = req.params;

    try {
        const workout = await workoutmodel.findOne({
            _id: id,
            user_id: req.user._id
        });

        if (!workout) {
            return res.status(404).json({ success: false, message: 'Workout not found' });
        }

        return res.status(200).json({ success: true, data: workout });
    } catch (error) {
        return res.status(400).json({ success: false, error: error.message });
    }
};

// Delete one workout only when it belongs to the authenticated user
exports.deleteWorkoutById = async (req, res) => {
    const { id } = req.params;

    try {
        const workout = await workoutmodel.findOneAndDelete({
            _id: id,
            user_id: req.user._id
        });

        if (!workout) {
            return res.status(404).json({ success: false, message: 'Workout not found' });
        }

        return res.status(200).json({
            success: true,
            message: 'The workout has been deleted',
            data: workout
        });
    } catch (error) {
        return res.status(400).json({ success: false, error: error.message });
    }
};

// Update one workout only when it belongs to the authenticated user
exports.updateWorkoutById = async (req, res) => {
    const { id } = req.params;
    const { data } = req.body;

    if (!data || typeof data !== 'object' || Array.isArray(data) || Object.keys(data).length === 0) {
        return res.status(400).json({
            success: false,
            message: 'Please provide workout fields to update'
        });
    }

    try {
        const updatedWorkout = await workoutmodel.findOneAndUpdate(
            { _id: id, user_id: req.user._id },
            data,
            { new: true, runValidators: true }
        );

        if (!updatedWorkout) {
            return res.status(404).json({ success: false, message: 'Workout not found' });
        }

        return res.status(200).json({
            success: true,
            message: 'The workout has been updated',
            data: updatedWorkout
        });
    } catch (error) {
        return res.status(400).json({ success: false, error: error.message });
    }
};
