import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { FriendService } from '../../application/services/FriendService';

export class FriendController {
  constructor(private friendService: FriendService) {}

  sendRequest = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const { receiverId } = req.body;
      const request = await this.friendService.sendRequest(req.userId!, receiverId);
      res.status(201).json(request);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  acceptRequest = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const request = await this.friendService.acceptRequest(req.params.id, req.userId!);
      res.json(request);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  rejectRequest = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const request = await this.friendService.rejectRequest(req.params.id, req.userId!);
      res.json(request);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  getFriends = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const friends = await this.friendService.getFriends(req.userId!);
      res.json(friends);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  getRequests = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const requests = await this.friendService.getRequests(req.userId!);
      res.json(requests);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };
}
