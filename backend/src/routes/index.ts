import { Router } from 'express';
import { UserRouter } from './users.routes.js';

export const APIRouter = Router();

APIRouter.use('/users', UserRouter);
