import { Router } from 'express';
import { loginController, meController, loginValidation } from '../controllers/auth.controller';
import { requireAuth } from '../middleware/auth.middleware';

const router = Router();

router.post('/login', loginValidation, loginController);
router.get('/me', requireAuth, meController);

export default router;

