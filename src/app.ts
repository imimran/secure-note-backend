import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import dotenv from 'dotenv';
dotenv.config();

import routes from './routes/index';
import { errorHandler } from './middlewares/error.middleware';
import { apiLimiter } from './middlewares/rate-limiter.middleware';
import { getHealthStatus } from './controllers/health.controller';
import { logger } from './config/logger';

const app = express();


app.set('trust proxy', 1);

// HTTP Security Headers
app.use(helmet());

//  Cross-Origin Resource Sharing (CORS) Configuration
const allowedOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(',').map(o => o.trim())
  : [];

logger.info(`Allowed CORS origins: ${process.env.CLIENT_ORIGIN}`);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS error: Origin ${origin} not allowed`));
      }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    maxAge: 86400 
  })
);

// Request Body Parsing Limit
app.use(express.json({ limit: '10kb' }));

// Prevent NoSQL Injection
app.use(mongoSanitize());

app.get('/health', getHealthStatus);

// Global API Rate Limiting
app.use('/api', apiLimiter);

// Routes & Error Middleware
app.use('/api', routes);
app.use(errorHandler);

export default app;