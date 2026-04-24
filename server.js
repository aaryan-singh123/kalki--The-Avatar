require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const cors = require('cors');
const User = require('./models/User');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/kalkiGame')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('DB Error:', err));

const JWT_SECRET = process.env.JWT_SECRET || 'kalki_legend_auth_9988776655';

app.post('/api/register', async (req, res) => {
    const { username, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ username, password: hashedPassword });
        res.json({ status: 'ok' });
    } catch (err) {
        res.json({ status: 'error', error: 'Username taken' });
    }
});

app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.json({ status: 'error', error: 'User not found' });

    if (await bcrypt.compare(password, user.password)) {
        const token = jwt.sign({ id: user._id }, JWT_SECRET);
        return res.json({ status: 'ok', token, level: user.unlockedLevel });
    }
    res.json({ status: 'error', error: 'Invalid password' });
});

app.post('/api/complete-level', async (req, res) => {
    const { token, levelCompleted } = req.body;
    try {
        const userPayload = jwt.verify(token, JWT_SECRET);
        const user = await User.findById(userPayload.id);
        if (levelCompleted + 1 > user.unlockedLevel) {
            user.unlockedLevel = levelCompleted + 1;
            await user.save();
        }
        res.json({ status: 'ok', newLevel: user.unlockedLevel });
    } catch (e) { res.json({ status: 'error' }); }
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));