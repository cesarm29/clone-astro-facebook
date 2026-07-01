import { IFriendRequestRepository } from '../../domain/repositories/IFriendRequestRepository';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { FriendRequest } from '../../domain/entities/FriendRequest';
import { FriendRequestStatus } from '../../domain/entities/FriendRequest';

export class FriendService {
  constructor(
    private friendRepo: IFriendRequestRepository,
    private userRepo: IUserRepository
  ) {}

  async sendRequest(senderId: string, receiverId: string): Promise<FriendRequest> {
    const existing = await this.friendRepo.findByUsers(senderId, receiverId);
    if (existing) {
      throw new Error('Friend request already exists');
    }
    return this.friendRepo.create(senderId, receiverId);
  }

  async acceptRequest(id: string, userId: string): Promise<FriendRequest> {
    const req = await this.friendRepo.updateStatus(id, FriendRequestStatus.ACCEPTED);
    return req;
  }

  async rejectRequest(id: string, userId: string): Promise<FriendRequest> {
    return this.friendRepo.updateStatus(id, FriendRequestStatus.REJECTED);
  }

  async getFriends(userId: string): Promise<{ id: string; name: string; email: string; avatar?: string }[]> {
    const friendIds = await this.friendRepo.findFriends(userId);
    const users = await Promise.all(friendIds.map(id => this.userRepo.findById(id)));
    return users.filter(Boolean).map(({ password, ...u }) => u);
  }

  async getRequests(userId: string): Promise<FriendRequest[]> {
    return this.friendRepo.findByReceiverId(userId);
  }
}
