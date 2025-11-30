import { Router } from 'express';
import { StatsController } from '../controllers/stats.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
const router = Router();
router.use(authMiddleware);
router.get('/heatmap', StatsController.heatmap);
router.get('/weekly', StatsController.weekly);
router.post('/streaks/:habitId', StatsController.streaks);
export default router;
