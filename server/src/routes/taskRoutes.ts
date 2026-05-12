import { Router } from 'express';
import { getTasks, postTask } from '../controllers/taskController';

const router = Router();

router.get('/', getTasks);
router.post('/', postTask);

export default router;