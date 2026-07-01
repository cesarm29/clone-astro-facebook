import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { ReactionService } from '../../application/services/ReactionService';
import { ReactionType } from '../../domain/entities/Reaction';

export class ReactionController {
  constructor(private reactionService: ReactionService) {}

  toggle = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const { postId, type } = req.body;
      const reaction = await this.reactionService.toggle(req.userId!, postId, type as ReactionType);
      res.json(reaction);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  getByPostId = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const reactions = await this.reactionService.getByPostId(req.params.postId);
      res.json(reactions);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };
}
