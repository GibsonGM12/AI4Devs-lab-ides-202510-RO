import { Router } from 'express';
import { createCandidateController, getCandidatesController } from '../controllers/candidates.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { UserRole } from '@prisma/client';
import { upload } from '../config/multer.config';

const router = Router();

router.get(
  '/',
  requireAuth,
  requireRole(UserRole.RECRUITER),
  getCandidatesController
);

router.post(
  '/',
  requireAuth,
  requireRole(UserRole.RECRUITER),
  upload.single('cv'),
  createCandidateController
);

export default router;

