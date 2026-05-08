const User = require('../models/User');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';
const md5 = (str) => crypto.createHash('md5').update(str).digest('hex');

exports.register = async (req, res) => {
    try {
        const { firstName, middleName, lastName, username, password } = req.body;

        // Check if username already exists
        const existing = await User.findOne({ where: { username } });
        if (existing) {
            return res.status(409).json({ message: 'Username already taken.' });
        }

        const user = await User.create({
            firstName, middleName, lastName, username,
            password: md5(password),
        });

        res.status(201).json({ message: 'User registered successfully', userId: user.id });
    } catch (error) {
        res.status(400).json({ message: 'Error registering user', error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required.' });
        }

        const user = await User.findOne({ where: { username, password: md5(password) } });
        if (!user) {
            return res.status(401).json({ message: 'Invalid username or password.' });
        }

        // Issue a JWT token valid for 24 hours
        const token = jwt.sign(
            { id: user.id, username: user.username },
            SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                username: user.username,
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};