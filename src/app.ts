import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env';
import routes from './routes/index';
import {
  requestId,
  errorHandler,
  notFound,
} from './middleware/index';

const app = express();

// Trust proxy for correct client IP when behind reverse proxy
app.set('trust proxy', 1);

// Security
app.use(helmet());

// CORS
app.use(
  cors({
    origin: env.isDevelopment ? true : undefined,
    credentials: true,
  })
);

// Request ID and timing
app.use(requestId);

// Logging
app.use(
  morgan(env.isDevelopment ? 'dev' : 'combined', {
    skip: (req) => req.url === '/health',
  })
);

// Body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// API routes
app.use(routes);

// 404
app.use(notFound);

// Error handler (must be last)
app.use(errorHandler);

export default app;
