const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const COOKIE_NAME = 'token';
const TOKEN_LIFETIME_MS = 60 * 60 * 1000;

const cookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: TOKEN_LIFETIME_MS,
});

const createToken = (userId) => jwt.sign(
    { sub: userId },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
);

const publicUser = (user) => ({
    id: user.id,
    email: user.email,
    role: user.role,
});

const register = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            return res.status(400).json({ message: 'A valid email is required.' });
        }
        if (typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({ message: 'Password must be at least 8 characters and no more than 72 bytes.' });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(409).json({ message: 'An account with this email already exists.' });
        }

        const user = await User.create({
            email: normalizedEmail,
            password: await bcrypt.hash(password, 12),
        });

        res.cookie(COOKIE_NAME, createToken(user.id), cookieOptions());
        return res.status(201).json({ user: publicUser(user) });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'An account with this email already exists.' });
        }
        return next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({ message: 'Email and password are required.' });
        }
        if (Buffer.byteLength(password) > 72) {
            return res.status(400).json({ message: 'Password must be no more than 72 bytes.' });
        }

        const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: 'Invalid email or password.' });
        }

        res.cookie(COOKIE_NAME, createToken(user.id), cookieOptions());
        return res.status(200).json({ user: publicUser(user) });
    } catch (error) {
        return next(error);
    }
};

const logout = (req, res) => {
    res.clearCookie(COOKIE_NAME, cookieOptions());
    return res.status(200).json({ message: 'Logged out successfully.' });
};

const getCurrentUser = (req, res) => res.status(200).json({ user: publicUser(req.user) });

module.exports = { register, login, logout, getCurrentUser };
