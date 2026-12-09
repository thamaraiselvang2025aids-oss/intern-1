const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const app = express();
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const helmet = require('helmet');
const connectDB = require('./Config/db');
app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true,
}));
app.use(helmet());
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api', require('./routes/uploadRoutes'));
app.use('/tasks', require('./routes/taskRoutes'));

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send("Get api working");
});

const startServer = async () => {
    try {
        if (!process.env.JWT_SECRET || Buffer.byteLength(process.env.JWT_SECRET) < 32) {
            throw new Error('JWT_SECRET must be configured with at least 32 characters.');
        }

        await connectDB();

        app.listen(3000, () => {
            console.log('Server running on 3000');
        });
    } catch (error) {
        console.log('Server startup failed:', error.message);
    }
};

startServer();