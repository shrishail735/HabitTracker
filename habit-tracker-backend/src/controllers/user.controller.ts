import { Request, Response } from 'express';
import { UserService } from '../services/user.service';
import endOfDay from 'date-fns/endOfDay/index';

export class UserController {
  static async profile(req: any, res: Response) {
    const user = await UserService.getProfile(req.userId);
    res.json(user);
  }

  static async update(req: any, res: Response) {
    const user = await UserService.updateProfile(req.userId, req.body);
    res.json(user);
  }

  static async exportCSV(req: any, res: Response) {
    const { start, end } = req.query;
    const csv = await UserService.exportEntriesCSV(req.userId, req.params.id, start, end);
    res.header('Content-Type', 'text/csv');
    res.attachment('entries.csv');
    res.send(csv);
  }
}
