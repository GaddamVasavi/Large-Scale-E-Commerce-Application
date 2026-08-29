import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { corsOptions } from './config';
import { 
  requestLogger, 
  apiLimiter, 
  errorHandler, 
  notFoundHandler 
} from './middleware';

const app = express();

// Security middlewares
app.use(helmet());
app.use(cors(corsOptions));

// Parsing middlewares
app.use(cookieParser());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Logging
app.use(requestLogger);

// Rate limiting
app.use('/api', apiLimiter);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
import { authRoutes } from './modules/auth';
import { userRoutes } from './modules/users';

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// 404 handler
app.use(notFoundHandler);

// Global Error Handler
app.use(errorHandler);

export default app;
