import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

mongoose.connect('mongodb://localhost:27017/submitform')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB error:', err));


const userSchema = new mongoose.Schema({
    name: String,
});

const User = mongoose.model('User', userSchema);

app.post('/submit', async (req, res) => {
    try {
        const { name } = req.body;
        
        if (!name) {
            return res.status(400).json({ message: 'Name is required' });
        }
        
        const user = await User.create({ name });
        res.status(201).json({ message: 'Saved successfully!', data: user });
    } catch (error) {
        res.status(500).json({ message: 'Error saving data' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
