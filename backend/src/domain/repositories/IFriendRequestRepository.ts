import { FriendRequest, FriendRequestStatus } from '../entities/FriendRequest';

export interface IFriendRequestRepository {
  create(senderId: string, receiverId: string): Promise<FriendRequest>;
  findByUsers(userId1: string, userId2: string): Promise<FriendRequest | null>;
  findByReceiverId(receiverId: string): Promise<FriendRequest[]>;
  findBySenderId(senderId: string): Promise<FriendRequest[]>;
  updateStatus(id: string, status: FriendRequestStatus): Promise<FriendRequest>;
  findFriends(userId: string): Promise<string[]>;
}
