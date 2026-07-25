import {
  addPointsToUser,
  createUser,
  getAllUsers,
  getUser,
} from '@src/controllers/users.controller.js';
import { Router } from 'express';

export const UserRouter = Router();

UserRouter.get('/', getAllUsers);
UserRouter.get('/:userID', getUser);

UserRouter.post('/', createUser);
UserRouter.post('/:userID/add-points', addPointsToUser);
