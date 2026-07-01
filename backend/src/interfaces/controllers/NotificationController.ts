import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { NotificationService } from '../../application/services/NotificationService';

export class NotificationController {
  constructor(private notifService: NotificationService) {}

  getByUserId = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const notifs = await this.notifService.getByUserId(req.userId!);
      res.json(notifs);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  markAsRead = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const notif = await this.notifService.markAsRead(req.params.id);
      res.json(notif);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };
}
