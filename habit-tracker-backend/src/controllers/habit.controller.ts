import { Request, Response } from 'express';
import { HabitController as _dummy } from './habit.controller';
import { HabitService } from '../services/habit.service';
import { AuthRequest } from '../middlewares/auth.middleware';

export class HabitController {
  static async create(req: any, res: Response) {
    const userId = req.userId;
    const newHabit = await HabitService.create(userId, req.body);
    res.status(201).json(newHabit);
  }

  static async list(req: any, res: Response) {
    const userId = req.userId;
    const habits = await HabitService.list(userId);
    res.json(habits);
  }

  static async get(req: any, res: Response) {
    const habit = await HabitService.getById(req.userId, req.params.id);
    res.json(habit);
  }

  static async update(req: any, res: Response) {
    const updated = await HabitService.update(req.userId, req.params.id, req.body);
    res.json(updated);
  }

  static async remove(req: any, res: Response) {
    await HabitService.remove(req.userId, req.params.id);
    res.status(204).send();
  }

  static async toggleHabit(req:any, res:Response) {
    try {
      const { habitId } = req.params;
      const userId = req.userId; // Assuming Auth middleware adds user
      const date = req.body.date;

      const result = await HabitService.toggleHabit(habitId, userId, date);

      res.json({
        message: 'Habit toggled successfully',
        data: result
      });
    } catch (err:any) {
      res.status(400).json({ error: err.message });
    }
  }

   static async getEntries(req: AuthRequest, res: Response) {
    try {
      const habitId = req.params.id;
      const { start, end } = req.query;

      const entries = await HabitService.getEntries(
        habitId,
        String(start),
        String(end),
        req.userId
      );

      res.json({ data: entries });
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message });
    }
  }

  // ------------------------------------------
  // POST /habits/:id/entries
  // ------------------------------------------
  static async upsertEntry(req: AuthRequest, res: Response) {
    try {
      const habitId = req.params.id;
      const { date, completed, notes } = req.body;

      const updated = await HabitService.upsertEntry(
        habitId,
        req.userId,
        date,
        completed,
        notes ?? ''
      );

      res.json({ data: updated });
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message });
    }
  }

  // ------------------------------------------
  // GET /habits/heatmap
  // ------------------------------------------
  static async getHeatmap(req: AuthRequest, res: Response) {
    try {
      const { start, end } = req.query;

      const heatmap = await HabitService.getHeatmap(
        req.userId,
        String(start),
        String(end)
      );

      res.json({ data: heatmap });
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message });
    }
  }
}
