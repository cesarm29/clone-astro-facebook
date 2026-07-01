import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { CommentService } from '../../application/services/CommentService';

export class CommentController {
  constructor(private commentService: CommentService) {}

  create = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const { postId, content } = req.body;
      const comment = await this.commentService.create(req.userId!, postId, content);
      res.status(201).json(comment);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  getByPostId = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const comments = await this.commentService.getByPostId(req.params.postId);
      res.json(comments);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  delete = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      await this.commentService.delete(req.params.id, req.userId!);
      res.status(204).send();
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };
}
