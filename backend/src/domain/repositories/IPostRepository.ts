import { Post } from '../entities/Post';

export interface IPostRepository {
  create(post: Omit<Post, 'id' | 'createdAt'>): Promise<Post>;
  findById(id: string): Promise<Post | null>;
  findByUserId(userId: string): Promise<Post[]>;
  getFeed(userIds: string[]): Promise<Post[]>;
  delete(id: string): Promise<void>;
}
