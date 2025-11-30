import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import dotenv from 'dotenv';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.routes';
import habitRoutes from './routes/habit.routes';
import entryRoutes from './routes/entry.routes';
import statsRoutes from './routes/stats.routes';
import userRoutes from './routes/user.routes';
import { errorMiddleware } from './middlewares/error.middleware';

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());
app.use(morgan('dev'));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));

app.use('/api/auth', authRoutes);
app.use('/api/habits', habitRoutes);
app.use('/api/entries', entryRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/users', userRoutes);

app.use(errorMiddleware);

export async function connectDB() {
  const uri = process.env.MONGO_URI!;
  await mongoose.connect(uri);
}

export default app;
