import { Router } from 'express';
import { jwtMiddleware } from '../auth/jwt.middleware';
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from './tasks.controller';

const router = Router();

router.use(jwtMiddleware);

router.post('/', createTask);
router.get('/', getTasks);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
