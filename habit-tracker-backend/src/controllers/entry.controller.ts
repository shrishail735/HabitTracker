import { Request, Response } from 'express';
import { EntryService } from '../services/entry.service';

export class EntryController {
  static async upsert(req: any, res: Response) {
    const userId = req.userId;
    const habitId = req.params.habitId;
    const { date, value, completed, notes } = req.body;
    const entry = await EntryService.upsertEntry(userId, habitId, date ?? new Date(), value, completed ?? true, notes);
    res.json(entry);
  }

  static async range(req: any, res: Response) {
    const userId = req.userId;
    const { habitId } = req.params;
    const { start, end } = req.query;
    const entries = await EntryService.getEntriesForRange(userId, habitId, new Date(start as string), new Date(end as string));
    res.json(entries);
  }

  static async remove(req: any, res: Response) {
    await EntryService.deleteEntry(req.userId, req.params.habitId, req.params.entryId);
    res.status(204).send();
  }
}
