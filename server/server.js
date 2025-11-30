import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import medicationRoutes from './routes/medication.js';
import metricRoutes from './routes/metrics.js';

// 1. Initialize Configuration
dotenv.config();

// 2. Connect to Database
connectDB();

const app = express();

// 3. Middleware
app.use(cors());
app.use(express.json());

// 4. Routes
app.use('/api/medications', medicationRoutes);
app.use('/api/metrics', metricRoutes);

// 5. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));