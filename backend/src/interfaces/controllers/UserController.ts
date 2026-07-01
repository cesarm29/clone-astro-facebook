import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { UserService } from '../../application/services/UserService';

export class UserController {
  constructor(private userService: UserService) {}

  getById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const user = await this.userService.getById(req.params.id);
      if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
      }
      res.json(user);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const user = await this.userService.updateProfile(req.userId!, req.body);
      res.json(user);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  search = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const q = req.query.q as string;
      if (!q) {
        res.json([]);
        return;
      }
      const users = await this.userService.search(q);
      res.json(users);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };
}
