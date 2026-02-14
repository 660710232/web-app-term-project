const express = require('express');
const bcrypt = require('bcrypt');
const { MongoClient } = require('mongodb');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

// MongoDB Connection URI
const uri = "mongodb+srv://phantawong_p:0909318896Tt@cluster0.vx0xt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const client = new MongoClient(uri);

async function connectDB() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');
        return client.db('Pongsatorn'); // แทนที่ด้วยชื่อ database ของคุณ
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error;
    }
}

let db;

connectDB()
    .then(database => {
        db = database;
    })
    .catch(console.dir);

// Register API
app.post('/register', async (req, res) => {
    try {
        const { username, password, name, lastname } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const users = db.collection('users');

        const existingUser = await users.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: 'Username already exists' });
        }

        await users.insertOne({ username, password: hashedPassword, name, lastname });
        res.json({ message: 'Register success!' });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Register failed' });
    }
});

// Login API
app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const users = db.collection('users');
        const user = await users.findOne({ username });

        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid password' });
        }

        res.json({ message: 'Login success!', user: { username: user.username, name: user.name, lastname: user.lastname } });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Login failed' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});