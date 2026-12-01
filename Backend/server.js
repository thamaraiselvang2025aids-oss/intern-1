const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const app = express();
const cors=require('cors')
require('dotenv').config();

const helmet = require('helmet');
const connectDB = require('./config/db');
app.use(cors())
app.use('/api',require('./routes/uploadRoutes'))
app.use(helmet());
app.use(express.json());

app.use('/tasks', require('./routes/taskRoutes'));

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send("Get api working");
});

const startServer = async () => {
    try {
        await connectDB();

        app.listen(3000, () => {
            console.log('Server running on 3000');
        });
    } catch (error) {
        console.log('Server startup failed:', error.message);
    }
};

startServer();