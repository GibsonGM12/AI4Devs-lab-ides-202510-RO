import { Router } from 'express';
import {
  searchInstitutionsController,
  searchCompaniesController,
  createInstitutionController,
  createCompanyController,
  searchInstitutionsValidation,
  createInstitutionValidation,
  createCompanyValidation,
} from '../controllers/autocomplete.controller';

const router = Router();

router.get('/institutions', searchInstitutionsValidation, searchInstitutionsController);
router.get('/companies', searchInstitutionsValidation, searchCompaniesController);
router.post('/institutions', createInstitutionValidation, createInstitutionController);
router.post('/companies', createCompanyValidation, createCompanyController);

export default router;

