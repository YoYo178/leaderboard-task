import type { NextFunction, Request, Response } from 'express';

import HTTP_STATUS_CODES from '@src/common/HttpStatusCodes.js';
import ENV, {NODE_ENVS} from '@src/common/env.js';
import logger from '@src/utils/logger.utils.js';

export const errorHandler = (error: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (ENV.NODE_ENV !== NODE_ENVS.TEST)
    logger.error(error?.message);

  const statusCode = HTTP_STATUS_CODES.InternalServerError;
  let errorMessage = 'Unknown error, please try again later.';

  if (error instanceof Error)
    errorMessage = error.message;

  res.status(statusCode).json({ error: errorMessage });
};