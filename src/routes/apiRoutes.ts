import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler';
import { getApiInfo } from '../controllers/apiController';
import messageRoutes from './messageRoutes';

const router = Router();

router.get('/', asyncHandler(getApiInfo));
router.use('/messages', messageRoutes);

export default router;
