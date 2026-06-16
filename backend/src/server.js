import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import { connectDB } from './config/db.js';
import router from './routes/authRoutes.js';
import notesRoutes from './routes/notesRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


app.use('/api/notes', notesRoutes);
app.use('/api/auth', authRoutes);

connectDB().then(app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`)
}));