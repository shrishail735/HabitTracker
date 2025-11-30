import { Router } from 'express';
import { HabitController } from '../controllers/habit.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
const router = Router();
router.use(authMiddleware);
router.get('/', HabitController.list);
router.post('/', HabitController.create);
router.get('/:id', HabitController.get);
router.put('/:id', HabitController.update);
router.delete('/:id', HabitController.remove);
router.patch('/:habitId/toggle', HabitController.toggleHabit);

// Get entries for calendar
router.get('/:id/entries', authMiddleware,HabitController.getEntries);

// Create/update entry for a day
router.post('/:id/entries', authMiddleware, HabitController.upsertEntry);

// Heatmap data (per habit or all habits)
router.get('/heatmap', authMiddleware, HabitController.getHeatmap);
export default router;
