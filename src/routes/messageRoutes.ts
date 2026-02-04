import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler';
import { handleWhatsAppIncoming } from '../controllers/messageController';

const router = Router();

router.post('/whatsapp', asyncHandler(handleWhatsAppIncoming));

export default router;
