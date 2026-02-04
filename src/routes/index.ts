import { Router } from 'express';
import healthRoutes from './healthRoutes';
import apiRoutes from './apiRoutes';

const router = Router();

router.use('/health', healthRoutes);
router.use('/api', apiRoutes);

export default router;
