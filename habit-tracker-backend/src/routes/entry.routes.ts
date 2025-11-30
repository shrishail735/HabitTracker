import { Router } from 'express';
import { EntryController } from '../controllers/entry.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
const router = Router();
router.use(authMiddleware);
router.post('/:habitId/entries', EntryController.upsert);
router.get('/:habitId/entries', EntryController.range);
router.delete('/:habitId/entries/:entryId', EntryController.remove);
export default router;
