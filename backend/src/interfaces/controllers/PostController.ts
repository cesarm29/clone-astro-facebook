import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { PostService } from '../../application/services/PostService';

export class PostController {
  constructor(private postService: PostService) {}

  create = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const { content, imageUrl } = req.body;
      const post = await this.postService.create(req.userId!, content, imageUrl);
      res.status(201).json(post);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  getFeed = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const posts = await this.postService.getFeed(req.userId!);
      res.json(posts);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  getUserPosts = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const posts = await this.postService.getUserPosts(req.params.userId);
      res.json(posts);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  delete = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      await this.postService.delete(req.params.id, req.userId!);
      res.status(204).send();
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };
}
