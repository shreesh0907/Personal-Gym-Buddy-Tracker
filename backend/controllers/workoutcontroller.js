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

    const numericLoad = Number(load);
    const numericReps = Number(reps);

    if (!title || !Number.isFinite(numericLoad) || numericLoad < 0 ||
        !Number.isInteger(numericReps) || numericReps < 1) {
        return res.status(400).json({
            success: false,
            error: 'Provide a title, a non-negative numeric load, and a positive whole-number rep count.'
        });
    }

    try {
        const workout = await workoutmodel.create({
            title,
            load: numericLoad,
            reps: numericReps,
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
    const allowedFields = ['title', 'load', 'reps'];

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return res.status(400).json({
            success: false,
            message: 'Please provide valid workout fields to update'
        });
    }

    const updates = Object.fromEntries(
        Object.entries(data).filter(([key]) => allowedFields.includes(key))
    );

    if (Object.keys(updates).length === 0) {
        return res.status(400).json({
            success: false,
            message: 'Only title, load, and reps can be updated'
        });
    }

    if ('title' in updates && (typeof updates.title !== 'string' || !updates.title.trim())) {
        return res.status(400).json({ success: false, message: 'Title cannot be empty' });
    }

    if ('load' in updates) {
        updates.load = Number(updates.load);
        if (!Number.isFinite(updates.load) || updates.load < 0) {
            return res.status(400).json({ success: false, message: 'Load must be a non-negative number' });
        }
    }

    if ('reps' in updates) {
        updates.reps = Number(updates.reps);
        if (!Number.isInteger(updates.reps) || updates.reps < 1) {
            return res.status(400).json({ success: false, message: 'Reps must be a positive whole number' });
        }
    }

    try {
        const updatedWorkout = await workoutmodel.findOneAndUpdate(
            { _id: id, user_id: req.user._id },
            updates,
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
