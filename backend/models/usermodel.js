const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const validator = require('validator');

const Schema = mongoose.Schema;
const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    }
});

// Register a user with a normalized email and a securely hashed password.
userSchema.statics.signup = async function (email, password) {
    if (typeof email !== 'string' || typeof password !== 'string' ||
        !email.trim() || !password) {
        throw new Error('Email and password are required');
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!validator.isEmail(normalizedEmail)) {
        throw new Error('Email is not valid');
    }

    if (!validator.isStrongPassword(password)) {
        throw new Error('Please enter a stronger password');
    }

    const exists = await this.findOne({ email: normalizedEmail });
    if (exists) {
        throw new Error('A user with this email already exists');
    }

    const hash = await bcrypt.hash(password, 10);

    try {
        return await this.create({ email: normalizedEmail, password: hash });
    } catch (error) {
        // The unique index is the final protection against concurrent signups.
        if (error.code === 11000) {
            throw new Error('A user with this email already exists');
        }
        throw error;
    }
};

// Authenticate using the same normalized email format as registration.
userSchema.statics.login = async function (email, password) {
    if (typeof email !== 'string' || typeof password !== 'string' ||
        !email.trim() || !password) {
        throw new Error('Email and password are required');
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!validator.isEmail(normalizedEmail)) {
        throw new Error('Email is not valid');
    }

    const user = await this.findOne({ email: normalizedEmail });
    if (!user) {
        throw new Error('Incorrect email or password');
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
        throw new Error('Incorrect email or password');
    }

    return user;
};

module.exports = mongoose.model('User', userSchema);
