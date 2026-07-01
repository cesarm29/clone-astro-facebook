import { IPostRepository } from '../../domain/repositories/IPostRepository';
import { IFriendRequestRepository } from '../../domain/repositories/IFriendRequestRepository';
import { Post } from '../../domain/entities/Post';

export class PostService {
  constructor(
    private postRepo: IPostRepository,
    private friendRepo: IFriendRequestRepository
  ) {}

  async create(userId: string, content: string, imageUrl?: string): Promise<Post> {
    return this.postRepo.create({ userId, content, imageUrl });
  }

  async getFeed(userId: string): Promise<Post[]> {
    const friendIds = await this.friendRepo.findFriends(userId);
    const allIds = [userId, ...friendIds];
    return this.postRepo.getFeed(allIds);
  }

  async getUserPosts(userId: string): Promise<Post[]> {
    return this.postRepo.findByUserId(userId);
  }

  async delete(id: string, userId: string): Promise<void> {
    const post = await this.postRepo.findById(id);
    if (!post || post.userId !== userId) {
      throw new Error('Unauthorized');
    }
    return this.postRepo.delete(id);
  }
}
