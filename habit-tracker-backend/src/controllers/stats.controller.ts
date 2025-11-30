import { Request, Response } from 'express';
import { StatsService } from '../services/stats.service';

export class StatsController {
  static async heatmap(req: any, res: Response) {
    const userId = req.userId;
    const { start, end } = req.query;
    const data = await StatsService.heatmap(userId, new Date(start as string), new Date(end as string));
    res.json(data);
  }

  static async weekly(req: any, res: Response) {
    const userId = req.userId;
    const { start, end } = req.query;
    const data = await StatsService.weeklyCompletion(userId, new Date(start as string), new Date(end as string));
    res.json(data);
  }

  static async streaks(req: any, res: Response) {
    const userId = req.userId;
    const { habitId } = req.params;
    const { daysOfWeek } = req.body;
    const data = await StatsService.streaks(userId, habitId, daysOfWeek);
    res.json(data);
  }
}
