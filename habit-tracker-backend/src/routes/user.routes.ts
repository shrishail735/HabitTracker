import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
const router = Router();
router.use(authMiddleware);
router.get('/me', UserController.profile);
router.put('/me', UserController.update);
router.get('/export/:id', UserController.exportCSV);
export default router;
