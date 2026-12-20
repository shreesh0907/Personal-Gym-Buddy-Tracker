const jwt = require('jsonwebtoken');
const usermodel = require('../models/usermodel');

const requireAuth = async (req, res, next) => {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, error: 'Bearer token required' });
    }

    const token = authorization.slice('Bearer '.length).trim();
    if (!token) {
        return res.status(401).json({ success: false, error: 'Bearer token required' });
    }

    try {
        const { _id } = jwt.verify(token, process.env.SECRET);
        const user = await usermodel.findById(_id).select('_id');

        if (!user) {
            return res.status(401).json({ success: false, error: 'User account no longer exists' });
        }

        req.user = user;
        return next();
    } catch (error) {
        return res.status(401).json({ success: false, error: 'Invalid or expired authentication token' });
    }
};

module.exports = requireAuth;
