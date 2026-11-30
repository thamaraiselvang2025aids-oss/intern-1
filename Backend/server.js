const express = require('express');
const app = express();
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const cors = require('cors');
const crypto = require('crypto');
const Product = require('./models/Product');
const taskRoutes = require('./routes/taskRoutes');

const port = process.env.PORT || 3000;
const mongoUrl = process.env.MONGO_URL;

const hashPassword = (password) => {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`;
};

app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
}));
app.use(express.json());
app.use('/api/tasks', taskRoutes);

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
}, {
    timestamps: true,
});

const User = mongoose.model('User', userSchema);

const starterProducts = [
    {
        id: 'everyday-tote',
        name: 'Everyday Canvas Bag',
        category: 'Bags',
        price: 45,
        image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85',
        description: 'A roomy canvas bag for daily errands, work, and everything you like to keep close.',
        color: 'Natural / Olive',
    },
    {
        id: 'weekender-bag',
        name: 'Canvas Weekender Bag',
        category: 'Bags',
        price: 98,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
        description: 'A durable travel bag with useful pockets and room for a weekend away.',
        color: 'Forest / Sand',
    },
    {
        id: 'straight-denim',
        name: 'Straight Leg Denim Pants',
        category: 'Pants',
        price: 72,
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85',
        description: 'Classic straight-leg denim with a comfortable fit for everyday wear.',
        color: 'Indigo',
    },
    {
        id: 'relaxed-pants',
        name: 'Relaxed Fit Pants',
        category: 'Pants',
        price: 68,
        image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85',
        description: 'Lightweight relaxed-fit pants with an easy shape and comfortable feel.',
        color: 'Sand',
    },
    {
        id: 'everyday-laptop',
        name: 'Everyday Laptop 14"',
        category: 'Laptops',
        price: 899,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',
        description: 'A portable laptop for everyday work, study, browsing, and entertainment.',
        color: 'Silver',
    },
    {
        id: 'pro-laptop',
        name: 'Pro Laptop 15"',
        category: 'Laptops',
        price: 1299,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85',
        description: 'A powerful laptop with a large display for demanding projects and creative work.',
        color: 'Space gray',
    },
];

const connectDB = async () => {
    if (!mongoUrl) {
        throw new Error('MONGO_URL is not set. Add it to Backend/.env to connect to MongoDB.');
    }

    await mongoose.connect(mongoUrl);
    if (await Product.countDocuments() === 0) {
        await Product.insertMany(starterProducts);
    }
    console.log('Connected to MongoDB');
};

app.get('/', (req, res) => {
    res.send('Get api working');
});

app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find()
            .select('id name category price image description color -_id')
            .sort({ name: 1 })
            .lean();
        res.json(products);
    } catch (error) {
        console.error('Could not load products:', error.message);
        res.status(500).json({ message: 'Could not load products' });
    }
});

app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findOne({ id: req.params.id })
            .select('id name category price image description color -_id')
            .lean();
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        console.error('Could not load product:', error.message);
        res.status(500).json({ message: 'Could not load product' });
    }
});

app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find().select('_id name email').lean();

        res.json(users.map(user => ({
            id: user._id,
            name: user.name,
            email: user.email,
        })));
    } catch (error) {
        console.error('Could not load users:', error.message);
        res.status(500).json({ message: 'Could not load users' });
    }
});

app.post('/api/users', async (req, res) => {
    const body = req.body || {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email and password are required' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ message: 'Enter a valid email address' });
    }
    if (password.length < 8) {
        return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        const user = await User.create({ name, email, password: hashPassword(password) });
        return res.status(201).json({
            id: user._id,
            name: user.name,
            email: user.email,
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'Email already registered' });
        }
        console.error('Could not register user:', error.message);
        res.status(500).json({ message: 'Could not register user' });
    }
});

app.use('/api', (req, res) => {
    res.status(404).json({ message: 'API route not found' });
});

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server is running on ${port}`);
    });
}).catch(error => {
    console.error('Could not start backend:', error.message);
    process.exitCode = 1;
});
