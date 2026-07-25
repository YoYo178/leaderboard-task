import morgan from 'morgan';
import helmet from 'helmet';
import express from 'express';
import cors from 'cors';

import ENV, { NODE_ENVS } from '@src/common/env.js';
import { errorHandler } from './middlewares/errorHandler.middleware.js';
import { APIRouter } from './routes/index.js';
import { CORSConfig } from './config/cors.config.js';
import { connectDB } from './common/db.js';
import logger from './utils/logger.utils.js';

/******************************************************************************
                                Setup
******************************************************************************/

// Connect to MongoDB
await connectDB();

const app = express();

// **** Middlewares **** //
app.use(cors(CORSConfig));
app.use(express.json());

// Show routes called in console during development
if (ENV.NODE_ENV === NODE_ENVS.DEVELOPMENT) {
  app.use(morgan('dev'));
}

// Security
if (ENV.NODE_ENV === NODE_ENVS.PRODUCTION) {
  if (!ENV.DISABLE_HELMET) {
    app.use(helmet());
  }
}

app.use('/api', APIRouter);

// Add error handler
app.use(errorHandler);

// Start the server
const PORT = ENV.PORT || 3000;
app.listen(PORT, () => {
  logger.info('Express server started on port: ' + ENV.PORT.toString());
});